"use client";

import { useState } from "react";

const installCommand = "curl -fsSL https://pressure.sh/install.sh | sh";

export function CopyInstall() {
  const [copied, setCopied] = useState(false);

  async function copyCommand() {
    try {
      await navigator.clipboard.writeText(installCommand);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div className="install-cta" id="install">
      <div className={`command${copied ? " copied" : ""}`}>
        <span className="shell-prompt" aria-hidden="true">$</span>
        <code id="install-command">{installCommand}</code>
        <button
          type="button"
          className="copy-button"
          onClick={copyCommand}
          aria-label={copied ? "Install command copied" : "Copy install command"}
          aria-describedby="install-platforms install-command"
        >
          {copied ? (
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 6 9 17l-5-5" /></svg>
          ) : (
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <rect x="9" y="9" width="12" height="12" rx="2" />
              <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
            </svg>
          )}
        </button>
        <span className="copy-feedback" role="status">{copied ? "Copied" : ""}</span>
      </div>
      <p id="install-platforms">For macOS on Apple Silicon or Intel. Free &amp; open source.</p>
    </div>
  );
}
