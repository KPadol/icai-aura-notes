# ICAI AURA Study Guide — Artificial Intelligence for CA Students

[![License: MIT](https://img.shields.io/badge/License-MIT-14503C.svg)](LICENSE)
[![Live Guide](https://img.shields.io/badge/Live%20Site-icai--aura--notes.pages.dev-14503C)](https://icai-aura-notes.pages.dev/)
[![Modules](https://img.shields.io/badge/Modules-06%20(%2033%20Lessons%20)-3B4144)](#course-syllabus-overview)
[![Stack](https://img.shields.io/badge/Stack-HTML%20%E2%80%A2%20CSS%20%E2%80%A2%20Vanilla%20JS-74797B)](#repository-structure)

> **Independent, structured study notes by Kartik**, distilled from the **ICAI Board of Studies (BoS) AURA Workshop** on practical Artificial Intelligence workflows for Chartered Accountancy students and practitioners.
>
> **Live Guide:** [https://icai-aura-notes.pages.dev](https://icai-aura-notes.pages.dev)

---

## Why This Project Exists

AI workshops move fast across dozens of tools—from Custom GPTs and NotebookLM to Excel VBA, Apps Script, Python PDF redaction, and local browser dashboards. This guide organizes every workflow into an **auditable, verification-first study manual** built specifically for CA students:

- **Verification before trust:** Every workflow emphasizes reconciling totals, checking statutory applicability (AS / Ind AS, Income-tax Act, GST), inspecting citations, and maintaining human sign-off.
- **Zero-dependency static web architecture:** Clean semantic HTML, editorial CSS tokens, and progressive-enhancement vanilla JS—fast on mobile data, works offline once loaded, and prints cleanly to PDF.
- **Active recall built in:** Copyable CA-specific practice prompts, worked examples (with Indian numbering `₹6,00,000`), and expandable practice questions at the end of every module.

---

## Key Features

- **6 Structured Modules · 33 Lessons · 6 Practice Sets** plus a **Tool Quick Reference** and **CA/AI Glossary**.
- **Instant Index Filter (`#tocSearch`)**: Live keyword filtering across every module and lesson body.
- **Scroll-Spy Running Header**: Tracks the active section (`1.3 · Build a prompt from four parts`) and reading percentage.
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

## Repository Structure

```text
icai-aura-notes/
├── index.html                        # Semantic HTML5 guide + SEO/OpenGraph metadata
├── assets/
│   ├── css/
│   │   └── styles.css                # Editorial typography, ledger tables, responsive & print styles
│   └── js/
│       └── app.js                    # Index search, scroll spy, copy buttons, Q&A toggles, print hooks
├── resources/                        # Companion study materials, prompt packs & checklists
│   └── README.md
├── .github/
│   ├── ISSUE_TEMPLATE/
│   │   ├── bug_report.md             # UI / broken link / script issue template
│   │   └── content_update.md         # Statutory amendment / syllabus / typo update template
│   └── pull_request_template.md
├── CODE_OF_CONDUCT.md
├── CONTRIBUTING.md
├── LICENSE
├── SECURITY.md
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

---

## Deployment

Deployed automatically to **Cloudflare Pages** directly from the `main` branch:

- **Framework preset:** None (Static HTML)
- **Build command:** *(none)*
- **Build output directory:** `/`

---

## Disclaimer & Attribution

- These are **independent student study notes** prepared by **Kartik** for educational revision, based on topics covered in the **ICAI Board of Studies (BoS) AURA** workshop.
- This repository is **not** an official publication of the Institute of Chartered Accountants of India (ICAI), nor does it provide legal, tax, or audit advice.
- Always verify statutory provisions (Income-tax Act, GST laws, Accounting Standards / Ind AS, Standards on Auditing, and ICAI Code of Ethics) against the latest official ICAI editions and government notifications applicable to your exam attempt or engagement.

---

## Contributing & License

Contributions from fellow CA students and developers (typos, statutory applicability notes, broken links, or supplementary `resources/`) are welcome—see [CONTRIBUTING.md](CONTRIBUTING.md).

Released under the [MIT License](LICENSE).
