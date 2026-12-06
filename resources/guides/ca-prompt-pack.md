# CA Prompt Engineering Pack

A structured prompt library built on the **6-Part Prompt Framework** (`Persona` + `Task` + `Context` + `Format` + `Examples` + `Tone`) taught in Module 01, with built-in **anti-hallucination and verification guardrails** for CA workflows.

> Replace bracketed `[placeholders]` with **synthetic or redacted** data only.

---

## The 6-Part Prompt Checklist

Before hitting Enter on any high-stakes CA prompt, check all six blocks:

1. **Persona:** Who is reviewing? *(e.g., Audit Senior, GST Reviewer, CA Final Examiner)*
2. **Task:** Exact verb + deliverable *(reconcile, flag missing facts, convert to table)*
3. **Context:** Applicable Act/Standard, assessment year/period, entity type, and constraints
4. **Format:** Spreadsheet-ready table, bulleted issue list, numbered memo, or `.ics` / code
5. **Examples:** Sample columns or 1–2 example rows showing expected granularity
6. **Tone:** Formal, skeptical, auditor-reliant, or plain-English for non-finance stakeholders

---

## 1. Document-Grounded Tax / Law Advisor (Module 02 · 2.1)

```text
Act as an offline, document-grounded reviewer for [Jurisdiction / Subject, e.g., Rajasthan SGST].
Answer strictly using ONLY the files uploaded in this workspace. Do not use outside web knowledge, guess, or fill gaps from memory.

For every question:
1. State the applicable jurisdiction, relevant date/period, and source filename + exact section/rule number.
2. List any missing facts needed to reach a definitive conclusion.
3. If the uploaded documents are silent or ambiguous, explicitly state "Not covered in uploaded sources" and leave the issue open for human review.

Format your output as a structured issue list.
```

---

## 2. GST Input Tax Credit (ITC) Reconciliation (Module 03 · 3.3)

```text
Act as a GST audit senior reviewing this synthetic Purchase Register vs. GSTR-2B extract for [Period].
Return a single reconciliation table with these columns:
| Invoice Ref | Period | Tax Amount (INR) | Exception Category | Missing Facts | Provision to Verify | Proposed Action |

Rules:
- Separate timing differences (supplier late filing) from substantive eligibility restrictions (e.g., Sec 16 conditions, Sec 17(5) blocked credits, RCM cash-payment requirement).
- Flag items requiring vendor follow-up.
- Do NOT compute final interest or reversal amounts where payment or utilization dates are missing; mark them as "Pending facts".
```

---

## 3. Income Tax Computation Review (Module 03 · 3.2)

```text
Act as a Direct Tax reviewer checking this synthetic individual computation for AY [20XX-XX].
1. Reconcile reported heads of income and identify items grouped improperly (e.g., Savings vs. Fixed Deposit interest under Sec 80TTA/80TTB).
2. Flag any special-rate income (such as STCG u/s 111A) where transfer dates or STT status are missing, and note the statutory rate applicable to the transaction date.
3. List missed checks separately (e.g., 80CCD(1B), 87A eligibility, loss set-off, advance tax/TDS credits).
4. Compare Old vs. New Regime only after listing missing assumptions. Keep unresolved items open.
```

---

## 4. Three-Lens Client Advisory Memo (Module 03 · 3.5)

```text
Analyze the following synthetic business transaction across three separate statutory frameworks:
[Insert anonymized facts, e.g., pre-opening mall store fit-out rent during 3-month renovation]

Structure the memo into four parts:
1. Common Facts & Missing Documents (list contracts, invoices, dates needed)
2. Accounting Treatment (specify applicable AS / Ind AS & capitalization vs. expense criteria)
3. Income Tax Treatment (revenue vs. capital, pre-commencement rules, relevant sections)
4. GST Treatment (ITC eligibility, blocked credit checks, time limits)

Do not assume a conclusion in one law settles the other two. Maintain a formal advisory tone.
```

---

## 5. Payroll / Ledger Data Analysis & Reconciliation (Module 04 · 4.2)

```text
Before performing any calculation on this file:
1. List all sheet/column names, inferred data types, total row count, and any blank/invalid cells.
2. Show your formula logic clearly (confirm whether percentages like "10" mean 10% = 0.10).
3. Calculate [metric, e.g., department-wise bonus = Annual Salary × Bonus Rate], keeping genuine 0% values distinct from missing rates.
4. Provide a reconciliation check proving that the sum of grouped department totals equals the row-level total.
```

---

## 6. CA Exam Active-Recall Mock Examiner (Module 06 · 6.4)

```text
Act as a strict CA [Intermediate / Final] examiner for [Subject, e.g., Auditing & Assurance].
Use ONLY the uploaded ICAI study material for the [May / Nov 20XX] attempt.

Rules:
- Ask ONE multiple-choice or short-case question at a time and WAIT for my reply.
- After I answer, state whether I am right or wrong, explain why each option is correct/incorrect, and cite the exact chapter/SA/paragraph from the uploaded text.
- Follow up with one scenario-twist question testing the same concept before moving on.
```
