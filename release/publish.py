"""Publish both macOS binaries, then activate their verified installer."""

import argparse
import hashlib
from pathlib import Path
import subprocess

HERE = Path(__file__).resolve().parent
ORIGIN = "https://pressure-releases.hvm-strategies.workers.dev"
TARGETS = (
    "aarch64-apple-darwin",
    "x86_64-apple-darwin",
)


def upload(key, content):
    subprocess.run(
        [
            "wrangler", "r2", "object", "put", f"pressure-releases/{key}",
            "--remote", "--pipe", "--config", str(HERE / "worker/wrangler.jsonc"),
        ],
        input=content,
        check=True,
    )
    download = subprocess.check_output(
        [
            "curl", "--proto", "=https", "--tlsv1.2", "--fail", "--silent", "--show-error",
            "--max-time", "120", "--retry", "2", f"{ORIGIN}/{key}",
        ]
    )
    if download != content:
        raise RuntimeError(f"Public download differs from uploaded object {key}")


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("dist_dir", type=Path, help="Build directory containing both macOS targets")
    args = parser.parse_args()
    installer = (HERE / "install.sh.in").read_text()
    for target in TARGETS:
        binary = (args.dist_dir / target / "pressure").read_bytes()
        digest = hashlib.sha256(binary).hexdigest()
        upload(f"bin/{digest}/pressure-{target}", binary)
        installer = installer.replace(f"@{target}@", digest)

    script = installer.encode()
    subprocess.run(["sh", "-n"], input=script, check=True)
    upload("install.sh", script)


if __name__ == "__main__":
    main()
