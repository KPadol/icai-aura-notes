# Contributing to ICAI AURA Study Guide

Thank you for helping make these notes clearer and more accurate for CA students!

## Ways You Can Contribute

- **Fix typos or broken links:** Correct spelling, broken reference URLs, or layout issues in `index.html` / `assets/css/styles.css`.
- **Flag statutory or syllabus updates:** If a Finance Act amendment, GST notification, or ICAI syllabus update affects an example (e.g., Section 111A rates, Schedule III applicability), open a Content Update issue citing the official notification or ICAI source.
- **Contribute study resources:** Add synthetic sample datasets, prompt packs, or revision checklists under `resources/`.

## Ground Rules

1. **Synthetic data only:** Never commit real client names, PAN, Aadhaar, GSTIN, bank details, or confidential firm files.
2. **Preserve the zero-build static stack:** Keep changes compatible with plain HTML, CSS, and vanilla JS without requiring build steps or external tracking scripts.
3. **Verify locally before submitting a PR:**
   ```bash
   python -m http.server 8080
   ```
   Check desktop and mobile layouts, TOC filtering, copy buttons, Q&A expand/collapse, and Print/PDF preview.

## Pull Request Process

1. Fork the repository and create a branch from `main` (e.g., `docs/update-sec-111a-note` or `fix/mobile-toc-focus`).
2. Keep commit messages concise and descriptive (e.g., `fix: correct broken ICAI link in module 3`).
3. Open a Pull Request using the PR template and describe what you tested.
