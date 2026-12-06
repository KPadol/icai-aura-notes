# AI Output & Privacy Verification Checklist

A printable 1-page control gate for CA articles, students, and practitioners. Remember the core rule: **AI assists; the CA signs and assures.**

---

## Gate 1: Before Uploading Anything (Confidentiality & Ethics)

- [ ] **No Client Identifiers:** Removed entity names, individual names, addresses, phone numbers, emails, bank account numbers, **PAN, Aadhaar, GSTIN, and CIN**.
- [ ] **Re-Identification Check:** Checked whether combinations of rare numbers/dates/locations could still identify a real client.
- [ ] **True PDF Redaction (If Using PDFs):** Confirmed sensitive text is actually removed—not merely covered with a visual black/white rectangle (test by pressing `Ctrl+F` and copy-pasting in the exported file).
- [ ] **Metadata & Attachments Stripped:** Checked PDF properties, comments, hidden sheets, and embedded attachments.
- [ ] **Approved Environment:** Using synthetic/masked fixtures for public tools, or firm-approved/privacy-opted-out tools for authorized work.

---

## Gate 2: While Reviewing the Output (Accuracy & Audit Trail)

- [ ] **Input & Population Match:** Row count, date range, currency units (Lakhs vs. Crores), and column definitions match the source file.
- [ ] **Calculation Reconciliation:** Grouped totals tie back to row-level totals; zero (`0`) is distinguished from missing/blank (`NULL`).
- [ ] **Statutory Currency & Citations:** Every section number, Finance Act rate (e.g., Sec 111A post-23 July 2024), Accounting Standard, or SA citation has been opened and verified in the **official bare act or ICAI edition**—never trusted solely from LLM memory.
- [ ] **Assumptions vs. Facts Separated:** Invented placeholders or assumed dates/rates are clearly flagged as open questions.
- [ ] **Code / Automation Dry-Run:** Tested VBA, Apps Script, Python, or HTML tools on a **duplicate test folder / test calendar / dummy CSV** before touching live data.

---

## Gate 3: The FETEP Ethical AI Check (Module 03 · 3.7)

| Letter | Principle | Sign-Off Question |
| :---: | :--- | :--- |
| **F** | **Fairness** | Could this prompt or model flag specific vendors, regions, or groups disproportionately without objective evidence? |
| **E** | **Explainability** | Can I justify *why* the flagged alert or output makes sense on the underlying facts without saying *"the AI said so"*? |
| **T** | **Transparency** | Have I documented the exact input file, rules, thresholds, and prompt used so a reviewer can reproduce the result? |
| **E / A** | **Accountability** | Who is the named human reviewer/partner taking professional responsibility for this deliverable? |
| **P** | **Privacy** | Did I minimize uploaded data and comply with ICAI Code of Ethics confidentiality obligations? |
