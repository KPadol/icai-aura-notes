# Contributing to ICAI AURA Study Guide

Thank you for helping make these notes and practice tools clearer and more accurate for CA students!

## Ways You Can Contribute

- **Fix typos or broken links:** Correct spelling, broken reference URLs, or layout issues in `index.html` or `assets/css/styles.css`.
- **Flag statutory or syllabus updates:** If a Finance Act amendment, GST notification, or ICAI syllabus change affects an example, open a [Content Update](https://github.com/KPadol/icai-aura-notes/issues/new?template=content_update.yml) citing the official source.
- **Contribute synthetic resources:** Add 100% dummy sample datasets, prompt packs, or starter scripts under `resources/`.
- **Improve accessibility & documentation:** Refine keyboard navigation, print styles, or usage instructions.

## Ground Rules

1. **Synthetic data only:** Never commit real client names, PAN, Aadhaar, GSTIN, bank details, or confidential firm files.
2. **Preserve the zero-build static stack:** Keep changes compatible with plain HTML, CSS, and vanilla JS without requiring build tools or external tracking scripts.
3. **Verify locally before opening a PR:**
   ```bash
   python -m http.server 8080
   ```
   And run the same syntax checks our CI workflow runs:
   ```bash
   node --check assets/js/app.js
   python -m py_compile resources/automations/pdf_redactor.py
   ```
   Check desktop and mobile widths, TOC search, copy buttons, Q&A toggles, and Print/PDF preview.

## Branch & Pull Request Workflow

1. Fork the repository and create a branch from `main` (e.g., `docs/update-gst-note` or `fix/mobile-toc-focus`).
2. Follow **Conventional Commits** (`feat:`, `fix:`, `docs:`, `chore:`, `refactor:`, `test:`) and **Semantic Versioning** (`SemVer`).
3. Open a Pull Request using `.github/PULL_REQUEST_TEMPLATE.md` and ensure the `CI` workflow passes before requesting review.

### Issue Labels

- `bug` — broken link, layout issue, or script bug
- `documentation` — statutory/syllabus update, typo, or guide clarity
- `enhancement` — new synthetic dataset, resource, or UI improvement
- `good first issue` / `help wanted` — beginner-friendly contributions
- `needs-triage` — newly opened issue awaiting maintainer review

## Code of Conduct & Support

Participation is governed by our [Code of Conduct](./CODE_OF_CONDUCT.md). For general questions or study ideas, see [SUPPORT.md](./SUPPORT.md).
