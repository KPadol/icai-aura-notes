<p align="center">
  <img src="assets/logo.svg" width="84" alt="ICAI AURA Study Guide Logo" />
</p>

<h1 align="center">ICAI AURA Study Guide</h1>

<p align="center">
  Independent, verification-first AI study notes and synthetic practice kit for Chartered Accountancy students, based on the <a href="https://learning.icai.org/committee/bos/workshop/online/">ICAI Board of Studies (BoS) AURA Workshop</a> — authored by <strong>Kartik</strong>.
</p>

<p align="center">
  <a href="https://icai-aura-notes.pages.dev/"><strong>Read the Live Study Guide → icai-aura-notes.pages.dev</strong></a>
</p>

<p align="center">
  <a href="https://icai-aura-notes.pages.dev/"><img alt="Live Site" src="https://img.shields.io/badge/Live%20Site-icai--aura--notes.pages.dev-14503C"></a>
  <a href="https://github.com/KPadol/icai-aura-notes/actions/workflows/ci.yml"><img alt="CI" src="https://github.com/KPadol/icai-aura-notes/actions/workflows/ci.yml/badge.svg"></a>
  <a href="./LICENSE"><img alt="License: MIT" src="https://img.shields.io/badge/License-MIT-3B4144.svg"></a>
  <img alt="Modules" src="https://img.shields.io/badge/Modules-06%20%C2%B7%2033%20Lessons-74797B">
</p>

<p align="center">
  <img src="assets/social-preview.png" alt="ICAI AURA Study Guide overview" width="720" />
</p>

---

## Why This Project Exists

AI workshops move fast across dozens of tools—from Custom GPTs and NotebookLM to Excel VBA, Apps Script, Python PDF redaction, and local browser dashboards. This guide organizes every workflow into an **auditable, verification-first study manual** built specifically for CA students:

- **Verification before trust:** Every workflow emphasizes reconciling totals, checking statutory applicability (AS / Ind AS, Income-tax Act, GST), inspecting citations, and maintaining human sign-off.
- **Zero-dependency static web architecture:** Clean semantic HTML, editorial CSS tokens, and progressive-enhancement vanilla JS—fast on mobile data, works offline once loaded, and prints cleanly to PDF.
- **Hands-on synthetic practice kit:** Includes dummy payroll & GST datasets, copyable CA prompts, and starter automations in [`resources/`](./resources/README.md) so students can test safely without touching real client data.

---

## Key Features

- **6 Structured Modules · 33 Lessons · 6 Practice Sets** plus a **Tool Quick Reference**, **Glossary**, and **Companion Kit**.
- **Instant Index Filter (`#tocSearch`)**: Live keyword filtering across every module and lesson body.
- **Scroll-Spy Running Header**: Tracks the active section (`1.3 · Build a prompt from four parts`), reading percentage, and minimalist GitHub link.
- **One-Click Prompt Copy**: Copy synthetic, review-ready CA prompts for GST ITC reconciliation, audit memos, VBA workbooks, and mock oral examiners.
- **Print-to-PDF Ready**: Dedicated `@media print` stylesheet automatically expands all Q&A answers and strips navigation chrome for clean paper study copies.
- **Accessible & Responsive**: Keyboard skip links, `aria-current` location tracking, `prefers-reduced-motion` support, and collapsible mobile TOC drawer.

---

## Course Syllabus Overview

| Module | Topic | What You Learn |
| :--- | :--- | :--- |
| **01** | **AI Fundamentals & Prompt Engineering** | Turing to Transformers, ML/DL/NLP distinctions, 4-part + 6-part prompt design, iterative testing |
| **02** | **Finance & Accounting Workflows** | Document-grounded GST/ICAI assistants, Canvas report drafting, Schedule III / policy templates, evidence trails |
| **03** | **Audit, Tax & Responsible AI** | Exception screening, Income Tax (Sec 80TTA / 111A / regime check), GST ITC reconciliation, SA 580/706 drafts, data redaction |
| **04** | **Data Analysis & Dashboarding** | Employee bonus reconciliation, visual CVs, 5-year Indian-currency forecasts, `.ics` compliance calendars, local CSV dashboards |
| **05** | **Vibe Coding & Productivity** | Choosing VBA vs Apps Script vs HTML/JS vs Python, workbook navigation macros, TDS challan extraction, PDF redaction |
| **06** | **Presentations & CA Study** | P2P internal audit decks (Gamma/Napkin/Canvas), NotebookLM citation auditing, Voice Mock Examiner, 3-RTP revision strategy |

---

## Student Resources Pack (`resources/`)

Explore the [`resources/`](./resources/README.md) directory for step-by-step walkthroughs, practice files, and starter scripts (100% synthetic data—no course media or real client data):

- **Curated Links & Tools:** [`resources/links-and-tools.md`](./resources/links-and-tools.md) — Official ICAI portals (`learning.icai.org`, `ai.icai.org`, SAs, Code of Ethics), AI platforms, and public dataset sources.
- **Playbooks & Checklists:** [`ca-prompt-pack.md`](./resources/guides/ca-prompt-pack.md), [`ai-verification-checklist.md`](./resources/guides/ai-verification-checklist.md), and [`notebooklm-rtp-playbook.md`](./resources/guides/notebooklm-rtp-playbook.md).
- **Synthetic Practice Datasets:** [`employee-bonus-sample.csv`](./resources/datasets/employee-bonus-sample.csv), [`gst-purchase-vs-2b.csv`](./resources/datasets/gst-purchase-vs-2b.csv), and [`compliance-sample.ics`](./resources/datasets/compliance-sample.ics).
- **Starter Automations:** [`workbook-index-builder.bas`](./resources/automations/workbook-index-builder.bas) (Excel VBA), [`gstr1-reminder.gs`](./resources/automations/gstr1-reminder.gs) (Google Apps Script), and [`pdf_redactor.py`](./resources/automations/pdf_redactor.py) (PyMuPDF).

---

## Repository Structure

```text
icai-aura-notes/
├── index.html                        # Semantic HTML5 guide + SEO/OpenGraph metadata
├── assets/
│   ├── logo.svg                      # Minimalist editorial project mark
│   ├── social-preview.png            # 1280×640 OpenGraph & GitHub social preview card
│   ├── css/
│   │   └── styles.css                # Editorial typography, ledger tables, responsive & print styles
│   └── js/
│       └── app.js                    # Index search, scroll spy, copy buttons, Q&A toggles, print hooks
├── resources/                        # Curated links, guides, synthetic datasets & starter automations
│   ├── README.md
│   ├── links-and-tools.md
│   ├── guides/
│   ├── datasets/
│   └── automations/
├── .github/
│   ├── workflows/ci.yml              # Automated HTML/JS/Python/dataset validation on push & PR
│   ├── ISSUE_TEMPLATE/               # Structured YAML bug, content-update & feature forms + config.yml
│   ├── CODEOWNERS
│   ├── PULL_REQUEST_TEMPLATE.md
│   └── dependabot.yml
├── CHANGELOG.md
├── CODE_OF_CONDUCT.md
├── CONTRIBUTING.md
├── LICENSE
├── NOTICE
├── SECURITY.md
├── SUPPORT.md
├── robots.txt
├── sitemap.xml
└── README.md
```

---

## Run Locally

No build tools, package managers, or API keys are required.

```bash
# 1. Clone the repository
git clone https://github.com/KPadol/icai-aura-notes.git
cd icai-aura-notes

# 2. Preview locally using any static server (e.g., Python or VS Code Live Server)
python -m http.server 8080
```

Then open [http://localhost:8080](http://localhost:8080) in your browser.

### Local validation checks (same as CI)

```bash
node --check assets/js/app.js
python -m py_compile resources/automations/pdf_redactor.py
```

---

## Deployment

Deployed automatically to **Cloudflare Pages** directly from the `main` branch:

- **Framework preset:** None (Static HTML)
- **Build command:** *(none)*
- **Build output directory:** `/`

---

## Disclaimer & Attribution

- These are **independent student study notes** prepared by **Kartik** for educational revision, based on topics covered in the **[ICAI Board of Studies (BoS) AURA Workshop](https://learning.icai.org/committee/bos/workshop/online/)**.
- This repository is **not** an official publication of the Institute of Chartered Accountants of India (ICAI), nor does it provide legal, tax, or audit advice.
- Always verify statutory provisions (Income-tax Act, GST laws, Accounting Standards / Ind AS, Standards on Auditing, and ICAI Code of Ethics) against the latest official ICAI editions and government notifications applicable to your exam attempt or engagement.

---

## Contributing, Support & License

- Questions or ideas? Check [SUPPORT.md](./SUPPORT.md) or [CHANGELOG.md](./CHANGELOG.md).
- Contributions (typos, statutory applicability notes, broken links, or synthetic `resources/`) are welcome—see [CONTRIBUTING.md](./CONTRIBUTING.md) and our [Code of Conduct](./CODE_OF_CONDUCT.md).
- Released under the [MIT License](./LICENSE).
