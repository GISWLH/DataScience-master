#!/usr/bin/env python3
"""Download free-to-read PDFs from their official sources into library/downloads/.

    python library/fetch.py              everything in sources.json
    python library/fetch.py llm agents   only these topics
    python library/fetch.py --list       show what is available

These files are free to read, but most may not be redistributed, so each reader
fetches them directly. Standard library only.
"""
import argparse
import json
import ssl
import sys
import time
import urllib.request
from pathlib import Path

HERE = Path(__file__).resolve().parent
OUT = HERE / "downloads"


def tls():
    """Default verification, plus the system bundle when Python ships without one."""
    ctx = ssl.create_default_context()
    bundle = Path("/etc/ssl/cert.pem")
    if not ctx.cert_store_stats()["x509_ca"] and bundle.exists():
        ctx.load_verify_locations(bundle)
    return ctx


def fetch(item, ctx):
    target = OUT / item["file"]
    if target.exists():
        return "already here"
    request = urllib.request.Request(item["url"], headers={"User-Agent": "Mozilla/5.0 (library fetch script)"})
    with urllib.request.urlopen(request, timeout=60, context=ctx) as response:
        data = response.read()
    if not data.startswith(b"%PDF"):
        raise ValueError("the server did not return a PDF")
    target.write_bytes(data)
    return f"{len(data) / 1e6:.2f} MB"


def main():
    cli = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    cli.add_argument("topics", nargs="*", help="topics to download (default: all)")
    cli.add_argument("--list", action="store_true", help="show what is available and exit")
    args = cli.parse_args()
    items = json.loads((HERE / "sources.json").read_text(encoding="utf-8"))
    topics = sorted({i["topic"] for i in items})
    wanted = args.topics
    unknown = set(wanted) - set(topics)
    if unknown:
        sys.exit(f"unknown topic: {', '.join(sorted(unknown))}. Choose from: {', '.join(topics)}")
    items = [i for i in items if not wanted or i["topic"] in wanted]
    if args.list:
        for i in items:
            print(f"{i['topic']:9} {i['title']}")
        return
    OUT.mkdir(exist_ok=True)
    ctx, failed = tls(), []
    for i in items:
        try:
            result = fetch(i, ctx)
        except Exception as error:
            result = f"failed: {error}"
            failed.append(i)
        print(f"{i['title']}: {result}", flush=True)
        if "arxiv.org" in i["url"] and result != "already here":
            time.sleep(3)  # arXiv asks automated clients to wait between requests
    if failed:
        sys.exit(f"{len(failed)} of {len(items)} failed; run again to retry only those.")


if __name__ == "__main__":
    main()
