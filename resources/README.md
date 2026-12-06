# Student Resources Pack — How to Use Every File

Companion guides, curated official links, synthetic practice datasets, and starter automation scripts built for Chartered Accountancy students studying the **[ICAI AURA Study Guide](https://icai-aura-notes.pages.dev/)**.

> **Synthetic & Educational Only:** All datasets and scripts use fictitious entity names and illustrative numbers. Never upload real client PAN, Aadhaar, GSTIN, bank statements, or confidential firm records into public AI tools.

---

## Quick Map

| Folder / File | What It Is | Module |
| :--- | :--- | :--- |
| [links-and-tools.md](links-and-tools.md) | Official ICAI portals, AI workspaces & dataset links | All |
| [guides/ca-prompt-pack.md](guides/ca-prompt-pack.md) | Copy-ready CA prompts (GST, Tax, Audit, Exam Prep) | 01–06 |
| [guides/ai-verification-checklist.md](guides/ai-verification-checklist.md) | Printable privacy, reconciliation & FETEP sign-off checklist | 01–05 |
| [guides/notebooklm-rtp-playbook.md](guides/notebooklm-rtp-playbook.md) | 3-RTP + Study Material active-recall system | 06 |
| [datasets/employee-bonus-sample.csv](datasets/employee-bonus-sample.csv) | 12-row synthetic payroll CSV with scaling & blank traps | 04 (4.2) |
| [datasets/gst-purchase-vs-2b.csv](datasets/gst-purchase-vs-2b.csv) | 8-row synthetic Purchase Register vs GSTR-2B file | 03 (3.3) |
| [datasets/compliance-sample.ics](datasets/compliance-sample.ics) | 4-event sample `.ics` compliance calendar | 04 (4.5) |
| [automations/workbook-index-builder.bas](automations/workbook-index-builder.bas) | Safe Excel VBA Sheet Index + `A1` Home-link macro | 05 (5.2) |
| [automations/gstr1-reminder.gs](automations/gstr1-reminder.gs) | Google Apps Script email reminder with dry-run guard | 05 (5.4) |
| [automations/pdf_redactor.py](automations/pdf_redactor.py) | Content-removing Python (`PyMuPDF`) PDF redactor | 05 (5.6) |

---

## 1. How to Use the Guides & Links

### [`links-and-tools.md`](links-and-tools.md)
1. Open [links-and-tools.md](links-and-tools.md) whenever you need verified URLs for **ICAI CA GPT**, the **ICAI BoS Workshop**, **Income Tax Section 111A**, **Schedule III / Non-Corporate Entities**, **NotebookLM**, **Google Colab**, or **Kaggle / data.gov.in**.
2. Bookmark the statutory links separately so you always cross-check AI answers against official primary sources.

### [`guides/ca-prompt-pack.md`](guides/ca-prompt-pack.md)
1. Pick the workflow prompt you need (e.g., *Document-Grounded Advisor*, *GST ITC Reconciliation*, *Income Tax Review*, or *Mock Examiner*).
2. Copy the prompt block and replace the `[bracketed placeholders]` with your **synthetic or redacted** data.
3. Keep the built-in guardrails (*"leave open if facts are missing"*, *"cite source filename and section"*) intact—they prevent the model from guessing.

### [`guides/ai-verification-checklist.md`](guides/ai-verification-checklist.md)
1. Run **Gate 1 (Before Uploading)** every time you attach a document or paste numbers into an AI chat.
2. Run **Gate 2 (Output Review)** to reconcile totals, check statutory dates/rates, and test code on dummy copies.
3. Run **Gate 3 (FETEP)** before relying on any automated flag or draft in a workpaper.

### [`guides/notebooklm-rtp-playbook.md`](guides/notebooklm-rtp-playbook.md)
1. Open [notebooklm.google.com](https://notebooklm.google.com/) and upload **only** official ICAI PDFs for your target attempt (Study Material + last 3 RTPs).
2. Run the **3-RTP Pattern Audit** prompts from Step 2 and click every `[1]`, `[2]` citation to verify the highlighted source passage.
3. Use Mind Maps, Flashcards, and the Voice Mock Examiner **after** reading the chapter yourself.

---

## 2. How to Practice with the Synthetic Datasets

### [`datasets/employee-bonus-sample.csv`](datasets/employee-bonus-sample.csv) *(Module 04 · 4.2)*
1. Download or open the CSV in **Excel**, **Python (pandas)**, or an AI data-analysis chat.
2. Prompt your AI assistant using the **Payroll Data Analysis** prompt from [ca-prompt-pack.md](guides/ca-prompt-pack.md#5-payroll--ledger-data-analysis--reconciliation-module-04--42).
3. **Verify your result against these known ground-truth checks:**
   - **Row count:** `12` employees (`79,30,000` INR total annual salary).
   - **Bonus trap #1 (Scaling):** `bonus_pct = 10` means `10%` (`0.10`), not `10×` salary. Total bonus across valid rows = **`₹5,75,900`**.
   - **Bonus trap #2 (`0%` vs Blank):** `E04` and `E10` have genuine **`0%`** bonus (`2` rows), while `E07` and `E12` are **blank/missing** (`2` rows). Do not silently convert blanks to `0%` without flagging them.
   - **Diversity denominator check:** Includes `Male`, `Female`, and `Prefer not to say` (`E07`)—grouped gender counts must sum to `12`.

### [`datasets/gst-purchase-vs-2b.csv`](datasets/gst-purchase-vs-2b.csv) *(Module 03 · 3.3)*
1. Upload the CSV (or paste its rows) into ChatGPT/Claude along with the **GST ITC Reconciliation** prompt from [ca-prompt-pack.md](guides/ca-prompt-pack.md#2-gst-input-tax-credit-itc-reconciliation-module-03--33).
2. Check whether your output correctly separates:
   - **Matched & eligible:** `INV-2026-001`, `INV-2026-008`
   - **Blocked credit u/s 17(5):** `INV-2026-002` (motor car u/s 17(5)(a)) and `INV-2026-003` (catering/food u/s 17(5)(b)(i))
   - **RCM cash-payment check:** `INV-2026-004` (legal services under RCM where `rcm_paid_in_cash = NO`)
   - **Timing difference vs Missing vendor filing:** `INV-2026-005`/`006` (Jan invoice reported in Feb 2B) vs `INV-2026-007` (missing in 2B, vendor follow-up needed).

### [`datasets/compliance-sample.ics`](datasets/compliance-sample.ics) *(Module 04 · 4.5)*
1. In **Google Calendar**, click **`+` next to Other calendars → Create new calendar** and name it `Test Compliance Import` *(never test directly on your main calendar)*.
2. Go to **Settings → Import & export → Import**, select `compliance-sample.ics`, and choose your **Test Compliance Import** calendar.
3. **Reconcile the import dialog:** Confirm it reports **4 of 4 events imported** (`TDS/TCS`, `GSTR-1`, `EPF/ESI`, `GSTR-3B`) and check the reminder notification timing.

---

## 3. How to Run the Starter Automations Safely

### [`automations/workbook-index-builder.bas`](automations/workbook-index-builder.bas) *(Excel VBA — Module 05 · 5.2)*
1. **Make a test copy** of any multi-sheet workbook and save it as **Excel Macro-Enabled Workbook (`.xlsm`)**.
2. Press **`Alt + F11`** to open the Visual Basic Editor.
3. Go to **File → Import File…** and select `workbook-index-builder.bas` (it appears under Modules as `AuraWorkbookNavigator`).
4. Press **`F5`** (or **Developer → Macros**) and run **`BuildSheetIndex`** first to generate the clickable `Index` sheet.
5. Run **`AddHomeLinksSafe`** second—it adds a `Home` link in cell `A1` **only where `A1` is empty**, skipping occupied cells and protected worksheets.

### [`automations/gstr1-reminder.gs`](automations/gstr1-reminder.gs) *(Google Apps Script — Module 05 · 5.4)*
1. Create a **test Google Sheet** with headers in Row 1:
   `Client Name` | `Email` | `Period` | `Agreed Date` | `Status`
2. Add 2–3 test rows using **your own email addresses** (never real client emails while testing).
3. Open **Extensions → Apps Script**, paste the contents of `gstr1-reminder.gs`, save, and click **Run (`sendGstr1Reminders`)**.
4. Leave `const PREVIEW_ONLY = true;` on your first run and inspect **Execution log** to confirm skipped blanks, duplicate guards, and remaining daily quota.
5. Only after verifying the preview log, change `PREVIEW_ONLY` to `false` and run again—processed rows are marked `SENT - <timestamp>` in Column E so re-runs never double-send.

### [`automations/pdf_redactor.py`](automations/pdf_redactor.py) *(Python / Google Colab — Module 05 · 5.6)*
Use only on **public or synthetic PDFs** in Colab or local Python (for confidential files, use your organisation's approved local workflow):

1. Install PyMuPDF:
   ```bash
   pip install pymupdf
   ```
2. Run the script on a sample PDF (for example, a public ICAI syllabus PDF):
   ```bash
   python resources/automations/pdf_redactor.py \
     --input sample.pdf \
     --output sample_redacted.pdf \
     --keywords "ICAI,student"
   ```
3. Inspect the printed summary (`Redacted X text match(es)` and `Post-save verification matches remaining: 0`), then open `sample_redacted.pdf` and test with **`Ctrl + F`** and copy-paste to confirm the underlying text is gone.
