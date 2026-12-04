# Getting Started

This guide covers the standalone macOS binary and running Pressure from source.

## Install

On macOS (Apple Silicon or Intel), run:

```sh
curl --proto '=https' --tlsv1.2 -fsSL https://pressure-releases.hvm-strategies.workers.dev/install.sh | sh
```

The standalone binary does not require Bun or Zig. The installer verifies its SHA-256 digest and installs it in `~/.local/bin`; set `PRESSURE_INSTALL_DIR` to use another directory.

Pressure uses OpenTUI for the terminal UI, and the source dependency surface is Bun-first. To run from a source checkout, install Bun and run:

```bash
bun install
```

## First Run

Start with mock mode to verify the UI works:

```bash
pressure --mock
```

Then run the live collector:

```bash
pressure
```

From a source checkout, the equivalent commands are `bun run dev` and `bun run start`.

## Select a Target

You can open the TUI with no target and pick one interactively:

```bash
pressure
```

Or preselect by app name:

```bash
pressure --app "Cursor"
```

Or by PID:

```bash
pressure --pid 8421
```

## First Useful Exports

Create a quick report:

```bash
pressure report --pid 8421 --record 30s --output report.md
```

Create a CSV trace:

```bash
pressure monitor --pid 8421 --record 5m --sample 1000 --output trace.csv
```

Capture snapshots:

```bash
pressure snapshot --pid 8421 --output before.json
pressure snapshot --pid 8421 --output after.json
```

Diff them:

```bash
pressure diff --before before.json --after after.json --output diff.md
```

## When To Use Which Export

- Use `monitor` when you need raw timeseries data for plotting or regression checks.
- Use `report` when you need a human-readable summary for a bug thread or issue.
- Use `snapshot` and `diff` when you need deeper evidence about which memory regions changed.

## Common Gotchas

- Some processes will not allow `vmmap` inspection without additional privileges.
- The live process list depends on what the current user can see.
- Lightweight live samples do not fabricate exact private-memory counters; capture `vmmap` snapshots when you need dirty/private region evidence.
