"""Capture real Pressure TUI frames for the website. Requires Bun and tmux."""

import json
import re
import shlex
import shutil
import subprocess
import tempfile
import time
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
DEST = ROOT / "web/public/demo.json"
SIZES = [(140, 40), (100, 34), (80, 30)]
TARGETS = ["Cursor.app", "Docker Desktop", "Google Chrome", "Slack", "Figma"]
SGR = re.compile(r"\x1b\[[0-9;:]*m")


def main():
    bun = shutil.which("bun")
    tmux = shutil.which("tmux")
    if not bun or not tmux:
        raise RuntimeError("Bun and tmux are required")

    data = {"version": json.loads((ROOT / "package.json").read_text())["version"], "targets": TARGETS, "layouts": {}}
    with tempfile.TemporaryDirectory(prefix="pressure-demo-") as directory:
        socket = str(Path(directory) / "tmux.sock")
        command = f"cd {shlex.quote(str(ROOT))} && exec {shlex.quote(bun)} run src/index.ts --mock --sample 1000"
        subprocess.run(
            [tmux, "-f", "/dev/null", "-S", socket, "new-session", "-d", "-s", "pressure", "-x", "140", "-y", "40", command],
            check=True,
        )

        def send(*keys):
            subprocess.run([tmux, "-f", "/dev/null", "-S", socket, "send-keys", *keys], check=True)

        def capture(columns, rows):
            raw = subprocess.check_output(
                [tmux, "-f", "/dev/null", "-S", socket, "capture-pane", "-peN"], text=True
            )
            lines = raw.rstrip("\n").split("\n")
            plain = [SGR.sub("", line) for line in lines]
            if len(lines) != rows or any(len(line) > columns for line in plain):
                raise RuntimeError(f"Unexpected terminal dimensions at {columns}x{rows}")
            if "Pressure" not in "\n".join(plain) or "Mode: mock" not in "\n".join(plain):
                raise RuntimeError("Pressure mock session is not ready")
            return lines

        try:
            time.sleep(2)
            for columns, rows in SIZES:
                subprocess.run(
                    [tmux, "-f", "/dev/null", "-S", socket, "resize-window", "-x", str(columns), "-y", str(rows)],
                    check=True,
                )
                send("Up", "Up", "Up", "Up", "Enter")
                time.sleep(3)
                frames = []
                for index, target in enumerate(TARGETS):
                    if index:
                        send("Down", "Enter")
                        time.sleep(2.5)
                    lines = capture(columns, rows)
                    if target not in SGR.sub("", "\n".join(lines)):
                        raise RuntimeError(f"Missing {target} at {columns}x{rows}")
                    frames.append(lines)
                data["layouts"][str(columns)] = {"cols": columns, "rows": rows, "frames": frames}
        finally:
            subprocess.run([tmux, "-f", "/dev/null", "-S", socket, "kill-server"], capture_output=True, check=False)

    DEST.parent.mkdir(parents=True, exist_ok=True)
    DEST.write_text(json.dumps(data, ensure_ascii=False, separators=(",", ":")) + "\n")
    print(f"Captured {sum(len(layout['frames']) for layout in data['layouts'].values())} frames to {DEST}")


if __name__ == "__main__":
    main()
