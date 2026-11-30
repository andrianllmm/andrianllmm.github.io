---
name: company-research
description: Research a company for the internship search: its intern program across past cycles, dates, pay, mode, MOA and hours, and whether it is legitimate. Use when asked to research, vet or look into a company, or before adding one to the internship tracker.
---

# Company Research

Build a sourced record of one company's internship program and its reliability. Open postings are only part of the picture: past cycles predict the next one, and a company with no posting today may still be the best target.

Load `internship-context` for the practicum constraints and the tracker format.

## Steps

1. **Program history.** Search for the company's intern program across at least the last two cycles: its official careers page, its Prosple employer page and that page's past listings, LinkedIn posts, and intern write-ups. Done when you can state, for each cycle you found, the program name, open and close dates, duration, and start date, or that no program was found after checking those sources.

2. **Current posting.** Find the official posting for the midyear cycle if one is open. An official posting outranks a job-board copy; when only a copy exists, record its URL and mark it as a copy. When only a search page exists, record that.

3. **Terms.** Record mode, location, allowance, hours or duration, eligibility (graduation window, year level, degree, citizenship), and whether the program works with school MOAs or OJT credit. Where sources conflict, keep both values and name the conflict.

4. **Legitimacy.** Check for a company website, employees findable on LinkedIn, independent press or funding, and reviews on Glassdoor or Indeed with their rating and count. Give one verdict:
   - **Legit**: real site plus independent evidence.
   - **Risky**: real but weak signals, such as a low rating, a tiny team, or no intern history.
   - **Red flags**: found only on job boards, implausible claims, many intern roles at once from an unknown firm, or charges the student.

5. **Fit.** Run `practicum-fit-check` on what you found.

6. **Record.** Present the result as a tracker row: Title, Job Posting Link, Notes, Priority (per the rubric in `tracker.md`), Opens, Deadline, Mode, Location, Allowance, Practicum OK, and the row group. Leave a field blank when no source supports it. Put the legitimacy verdict, the fit verdict, and the next expected opening (marked as an estimate) in Notes.

7. **Sources.** List every URL you used, so each value in the record traces to one.

When the user asks to add the company, write the row following `tracker.md`.
