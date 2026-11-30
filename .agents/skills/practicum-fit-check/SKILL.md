---
name: practicum-fit-check
description: Check an internship against the CMSC 195 practicum rules (midyear timing, hours, MOA, eligibility, mode) and return Fits, Risky or Ruled out. Use when deciding whether a posting or company works for the practicum, or when another skill needs a fit verdict.
---

# Practicum Fit Check

Judge one internship against the practicum constraints. Load `internship-context` and read its practicum reference first; its checks and verdict rules are the single source of truth.

## Steps

1. **Gather evidence.** Collect what the posting or research says about start date, duration or hours, eligibility, MOA or OJT credit, mode, and any fees. Use the posting text or `company-research` output the conversation already has; fetch the posting when you only have a link. Note whether the posting is open, closed or filled, judged by the application system as the tracker reference describes.

2. **Run every check.** Give each check in `practicum.md` a result of Pass, Risk, Fail or Unknown, quoting the evidence for it. A constraint marked TBD in `practicum.md` makes its check Unknown. Done when every check has a result and a quote or "no information".

3. **Verdict.** Apply the verdict rules in `practicum.md`.

4. **Questions.** For each Risk or Unknown, write the one question to ask the company or coordinator that would settle it ("Can the internship start in June and end by late July?").

## Output

A table of checks with results and evidence, then the verdict, the questions, and the tracker values: Practicum OK, and the Not applicable row group when the verdict is Ruled out or the posting is closed.
