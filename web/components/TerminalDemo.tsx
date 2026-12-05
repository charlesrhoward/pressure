"use client";

import { useEffect, useRef, useState } from "react";
import type { KeyboardEvent } from "react";
import type { Terminal } from "@xterm/xterm";

const targets = ["Cursor.app", "Docker Desktop", "Google Chrome", "Slack", "Figma"];

type Layout = {
  cols: number;
  rows: number;
  frames: string[][];
};

type DemoData = {
  targets: string[];
  layouts: Record<string, Layout>;
};

type DemoController = {
  select: (index: number) => void;
  selectAt: (clientX: number, clientY: number) => void;
};

function plainText(value: string) {
  return value.replace(/\x1b\[[\d;:]*m/g, "");
}

export function TerminalDemo({ fallback }: { fallback: string[] }) {
  const paneRef = useRef<HTMLDivElement>(null);
  const screenRef = useRef<HTMLDivElement>(null);
  const stillRef = useRef<HTMLPreElement>(null);
  const detailsRef = useRef<HTMLPreElement>(null);
  const controllerRef = useRef<DemoController | null>(null);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const pane = paneRef.current;
    const screen = screenRef.current;
    const still = stillRef.current;
    if (!pane || !screen || !still) return;

    let disposed = false;
    let terminal: Terminal | undefined;
    let observer: ResizeObserver | undefined;

    async function load() {
      const [{ Terminal: XtermTerminal }, response] = await Promise.all([
        import("@xterm/xterm"),
        fetch("/demo.json"),
      ]);
      if (!response.ok) throw new Error("Sample session unavailable");
      const data = (await response.json()) as DemoData;
      if (disposed || !screen || !pane || !still) return;

      const layouts = Object.values(data.layouts).sort((left, right) => left.cols - right.cols);
      let layout = layouts[layouts.length - 1];
      let selected = 0;
      let pending = Promise.resolve();
      const term = new XtermTerminal({
        cols: layout.cols,
        rows: layout.rows,
        fontSize: 15,
        fontFamily: "Menlo, Consolas, monospace",
        disableStdin: true,
        scrollback: 0,
        cursorBlink: false,
        theme: { background: "#090c10", foreground: "#d8e2ec" },
        allowProposedApi: false,
      });
      terminal = term;
      term.open(screen);
      const helperInput = screen.querySelector("textarea");
      helperInput?.setAttribute("id", "pressure-terminal-input");
      helperInput?.setAttribute("name", "pressure-terminal-input");
      const tty = screen.querySelector<HTMLElement>(".xterm-screen");
      if (!tty) throw new Error("Terminal renderer unavailable");

      function fit() {
        if (!pane || !screen || !tty) return;
        const scale = pane.clientWidth / tty.offsetWidth;
        if (!Number.isFinite(scale) || !scale) return;
        screen.style.transform = `scale(${scale})`;
        pane.style.height = `${Math.ceil(tty.offsetHeight * scale)}px`;
      }

      function render() {
        const { cols, rows } = layout;
        const frame = layout.frames[selected];
        pending = pending.then(
          () =>
            new Promise<void>((resolve) => {
              term.resize(cols, rows);
              term.write(`\x1b[0m\x1b[2J\x1b[H\x1b[?25l${frame.join("\r\n")}`, resolve);
            }),
        );
        pending.then(() => {
          if (disposed || !still || !detailsRef.current) return;
          fit();
          still.hidden = true;
          detailsRef.current.textContent = frame.map((line) => plainText(line).trimEnd()).join("\n");
          setReady(true);
        });
      }

      function select(index: number) {
        selected = (index + data.targets.length) % data.targets.length;
        setSelectedIndex(selected);
        render();
      }

      function resize() {
        const next = layouts.filter((item) => item.cols * 5.8 <= (pane?.clientWidth ?? 0)).pop() ?? layouts[0];
        if (layout !== next) {
          layout = next;
          render();
        } else {
          fit();
        }
      }

      controllerRef.current = {
        select,
        selectAt(clientX, clientY) {
          const rect = pane.getBoundingClientRect();
          const row = Math.floor(((clientY - rect.top) / rect.height) * layout.rows);
          const col = Math.floor(((clientX - rect.left) / rect.width) * layout.cols);
          const line = plainText(layout.frames[selected][row] ?? "");
          if (!line.includes("▸") || col > 62) return;
          const index = data.targets.findIndex((target) => line.includes(target));
          if (index >= 0) select(index);
        },
      };

      render();
      observer = new ResizeObserver(resize);
      observer.observe(pane);
    }

    load().catch(() => {
      if (detailsRef.current) {
        detailsRef.current.textContent = "The static Pressure TUI capture is shown. Interactive replay is unavailable.";
      }
    });

    return () => {
      disposed = true;
      controllerRef.current = null;
      observer?.disconnect();
      terminal?.dispose();
    };
  }, []);

  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.metaKey || event.altKey || event.ctrlKey) return;
    if (event.key === "ArrowDown") {
      controllerRef.current?.select(selectedIndex + 1);
    } else if (event.key === "ArrowUp") {
      controllerRef.current?.select(selectedIndex - 1);
    } else if (event.key === "Home") {
      controllerRef.current?.select(0);
    } else if (event.key === "End") {
      controllerRef.current?.select(targets.length - 1);
    } else if (/^[1-5]$/.test(event.key)) {
      controllerRef.current?.select(Number(event.key) - 1);
    } else if (event.key === "Escape") {
      document.getElementById(`terminal-target-${selectedIndex}`)?.focus();
      return;
    } else {
      return;
    }
    event.preventDefault();
  }

  return (
    <section className="terminal-section" aria-label="Interactive Pressure terminal demo">
      <div className="terminal-window">
        <div className="window-bar">
          <span className="window-dots" aria-hidden="true"><i /><i /><i /></span>
          <span>pressure <span className="sample-label">/ captured mock session</span></span>
          <div className="target-controls" role="group" aria-label="Sample target">
            {targets.map((target, index) => (
              <button
                id={`terminal-target-${index}`}
                key={target}
                type="button"
                aria-label={`Show ${target}`}
                aria-pressed={selectedIndex === index}
                onClick={() => controllerRef.current?.select(index)}
              >
                {index + 1}
              </button>
            ))}
          </div>
          <span className="window-status"><i aria-hidden="true" /> {ready ? "REAL TUI" : "LOADING"}</span>
        </div>

        <div
          className="demo-pane"
          ref={paneRef}
          role="region"
          tabIndex={0}
          aria-label="Pressure sample terminal. Use up and down arrows or numbers 1 through 5 to switch targets. Escape leaves the terminal."
          onKeyDown={handleKeyDown}
          onClick={(event) => controllerRef.current?.selectAt(event.clientX, event.clientY)}
        >
          <pre
            className="demo-still demo-fallback"
            ref={stillRef}
            aria-label="The actual Pressure TUI inspecting Cursor.app, with the process explorer, memory timeline, diagnosis, process drilldown, and event log."
          >
            {fallback.map((line) => `${plainText(line)}\n`).join("")}
          </pre>
          <div className="demo-screen" ref={screenRef} aria-hidden="true" />
        </div>
        <pre className="sr-only" ref={detailsRef} />
      </div>
      <p className="demo-caption"><span aria-hidden="true">↖</span> Real TUI capture · click a process or use ↑ ↓</p>
      <span className="sr-only" role="status">Showing {targets[selectedIndex]}</span>
    </section>
  );
}
