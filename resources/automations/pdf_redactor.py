"""ICAI AURA Study Guide — Module 05 (5.6) Safe PDF Redaction Starter.

Applies content-removing redaction annotations (not visual boxes) to a public
or synthetic PDF using PyMuPDF, strips document metadata, and verifies that the
redacted keywords no longer appear in extracted text.

Usage:
    pip install pymupdf
    python pdf_redactor.py --input sample.pdf --output sample_redacted.pdf --keywords "ICAI,student"
"""

from __future__ import annotations

import argparse
from pathlib import Path
import sys

import fitz  # PyMuPDF


def redact_pdf(input_path: Path, output_path: Path, keywords: list[str]) -> tuple[int, int]:
    """Redact keywords across all pages, scrub metadata, and verify output text."""
    doc = fitz.open(input_path)
    redacted_hits = 0

    try:
        for page in doc:
            page_hits = 0
            for kw in keywords:
                for rect in page.search_for(kw):
                    page.add_redact_annot(rect, fill=(0, 0, 0))
                    page_hits += 1
            if page_hits:
                page.apply_redactions()
                redacted_hits += page_hits

        doc.set_metadata({})
        doc.save(output_path, garbage=4, deflate=True)
    finally:
        doc.close()

    # Verification pass on saved file
    remaining_hits = 0
    check_doc = fitz.open(output_path)
    try:
        for page in check_doc:
            for kw in keywords:
                remaining_hits += len(page.search_for(kw))
    finally:
        check_doc.close()

    return redacted_hits, remaining_hits


def main() -> int:
    parser = argparse.ArgumentParser(description="Content-removing PDF redactor for public/synthetic PDFs.")
    parser.add_argument("--input", required=True, type=Path, help="Path to source PDF")
    parser.add_argument("--output", required=True, type=Path, help="Path for redacted output PDF")
    parser.add_argument("--keywords", required=True, help="Comma-separated keywords to redact")
    args = parser.parse_args()

    keywords = [k.strip() for k in args.keywords.split(",") if k.strip()]
    if not keywords:
        print("Error: Provide at least one non-empty keyword.", file=sys.stderr)
        return 1
    if not args.input.is_file():
        print(f"Error: Input file not found: {args.input}", file=sys.stderr)
        return 1

    redacted, remaining = redact_pdf(args.input, args.output, keywords)
    print(f"Redacted {redacted} text match(es) into {args.output}")
    print(f"Post-save verification matches remaining: {remaining}")
    if remaining:
        print("Warning: Check for split lines, case variations, or scanned images.", file=sys.stderr)
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
