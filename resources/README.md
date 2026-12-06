# Student Resources Pack

Companion guides, curated official links, synthetic practice datasets, and starter automation scripts built for Chartered Accountancy students studying the **ICAI AURA** curriculum.

> **Synthetic & Educational Only:** All datasets and scripts in this folder use fictitious entity names and illustrative numbers. Never paste real client PAN, Aadhaar, GSTIN, bank statements, or confidential firm records into public AI tools.

---

## Folder Map

| Folder / File | Purpose | Related Module |
| :--- | :--- | :--- |
| [links-and-tools.md](links-and-tools.md) | Curated directory of official ICAI portals, AI platforms, open datasets, and documentation | All Modules |
| [guides/ca-prompt-pack.md](guides/ca-prompt-pack.md) | 6-part prompt framework + copy-ready prompts for GST, Income Tax, Audit, and Exam Prep | Modules 01–06 |
| [guides/ai-verification-checklist.md](guides/ai-verification-checklist.md) | Pre-upload redaction, FETEP ethics check, and post-generation sign-off checklist | Modules 01–05 |
| [guides/notebooklm-rtp-playbook.md](guides/notebooklm-rtp-playbook.md) | Step-by-step system for source-grounded revision using ICAI modules, 3 RTPs, and Voice Mock Examiners | Module 06 |
| [datasets/employee-bonus-sample.csv](datasets/employee-bonus-sample.csv) | 12-row synthetic payroll CSV with intentional `0%` vs blank and rate-scaling traps for Excel/Python practice | Module 04 (4.2) |
| [datasets/gst-purchase-vs-2b.csv](datasets/gst-purchase-vs-2b.csv) | Synthetic Purchase Register vs GSTR-2B exception table (Sec 16, Sec 17(5), RCM, timing differences) | Module 03 (3.3) |
| [datasets/compliance-sample.ics](datasets/compliance-sample.ics) | Verified sample `.ics` compliance calendar ready for test-calendar import and event-count reconciliation | Module 04 (4.5) |
| [automations/workbook-index-builder.bas](automations/workbook-index-builder.bas) | Safe Excel VBA macro that creates a Sheet Index and `A1` Home links without overwriting occupied cells | Module 05 (5.2) |
| [automations/gstr1-reminder.gs](automations/gstr1-reminder.gs) | Google Apps Script starter with dry-run preview, duplicate-send protection, and quota guardrails | Module 05 (5.4) |
| [automations/pdf_redactor.py](automations/pdf_redactor.py) | Python (`PyMuPDF`) CLI script for true content-removing PDF redaction + metadata sanitization on public/synthetic PDFs | Module 05 (5.6) |
