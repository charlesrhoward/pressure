import { Brand } from "@/components/Brand";
import { CopyInstall } from "@/components/CopyInstall";
import { TerminalDemo } from "@/components/TerminalDemo";
import demoData from "@/public/demo.json";

const capabilities = [
  { symbol: "↗", label: "App growth" },
  { symbol: "⌁", label: "Runaway helpers" },
  { symbol: "▤", label: "Swap pressure" },
  { symbol: "⊞", label: "Process trees" },
  { symbol: "±", label: "Snapshot diffs" },
];

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="site-header wrap">
        <a href="/" aria-label="Pressure home"><Brand /></a>
        <nav aria-label="Main navigation">
          <a href="https://github.com/charlesrhoward/pressure#quick-start">Docs</a>
          <a className="source-link" href="https://github.com/charlesrhoward/pressure">
            GitHub <span aria-hidden="true">↗</span>
          </a>
        </nav>
      </header>

      <main id="main">
        <section className="hero" aria-labelledby="headline">
          <div className="pressure-field" aria-hidden="true">
            <div className="field-ring ring-one" />
            <div className="field-ring ring-two" />
            <div className="field-ring ring-three" />
            <div className="field-cross cross-horizontal" />
            <div className="field-cross cross-vertical" />
            <span className="field-label">MEM / 84.2</span>
          </div>

          <div className="wrap hero-layout">
            <div className="hero-copy">
              <div className="eyebrow"><span aria-hidden="true">///</span> Terminal memory diagnostics</div>
              <h1 id="headline">Find the<br />pressure<span>.</span></h1>
              <p>
                See what’s growing, which helper is running away, and when your Mac is running out of room.
              </p>
              <CopyInstall />
            </div>
            <TerminalDemo fallback={demoData.layouts["140"].frames[0]} />
          </div>
        </section>

        <section className="capabilities" aria-labelledby="capabilities-label">
          <div className="wrap capabilities-layout">
            <span className="micro" id="capabilities-label">Built to investigate</span>
            <ul>
              {capabilities.map((capability) => (
                <li key={capability.label}>
                  <span aria-hidden="true">{capability.symbol}</span>{capability.label}
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>

      <footer className="wrap">
        <a href="/" aria-label="Pressure home"><Brand compact /></a>
        <span className="footer-note">Less guessing. More evidence.</span>
        <a href="https://github.com/charlesrhoward/pressure/blob/main/LICENSE">MIT License</a>
      </footer>
    </>
  );
}
