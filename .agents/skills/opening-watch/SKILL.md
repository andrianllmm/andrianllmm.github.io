---
name: opening-watch
description: Check watched companies in the internship tracker for new midyear postings and update their Opens, Deadline and links.
disable-model-invocation: true
argument-hint: "[all]"
---

# Opening Watch

One sweep over the tracker's watched companies, looking for postings that opened since the last sweep. Load `internship-context` and read its tracker reference before touching the sheet.

## Steps

1. **Watch set.** Read the Tracker tab. The watch set is every row with Status `Pending` and Priority A or B, or every Pending row when the argument is `all`. Skip rows whose Practicum OK is `No`.

2. **Sweep.** For each company, check its official careers page and its Prosple employer page for a posting for the midyear cycle. Done when every company in the watch set has one of: a new posting (title, URL, opens, deadline), an updated date on a known posting, or "no change" with the pages you checked.

3. **Fit.** Run `practicum-fit-check` on each new posting.

4. **Write.** For each company with a change:
   - D: the official posting URL.
   - L and M: the open and close dates the posting states.
   - I: prepend `<YYYY-MM-DD>: <what changed>` to the existing note.
   - Q: the fit result.

   Leave Status and Priority as they are; suggest changes in the report instead. Read the written rows back.

5. **Report.** In chat, list in this order: new postings with fit verdicts, deadlines within 14 days, suggested Status, Priority or group changes, and the companies with no change. When the user approves group changes, re-sort following the tracker reference.

## Running it on a schedule

The postings this watches open mostly between February and April. To run it weekly, use `/schedule` with the prompt `/opening-watch`. A scheduled run needs web search and the Google Sheets connector; confirm both are available to it, and run the sweep by hand if they are not.
