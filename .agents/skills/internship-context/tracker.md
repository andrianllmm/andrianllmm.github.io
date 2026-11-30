# Internship tracker

Shared reference for the internship-search skills. The tracker is a Google Sheet built from a job-tracker template whose Apps Script and Metrics pivots read columns by position.

## Locating the sheet

The sheet URL lives in `local.md` in this folder (gitignored, because this repo is public). If the file is missing, ask the user for the tracker link and write it to that file as `Tracker: <url>`. Never commit the URL or paste it into tracked files.

Before the first read or write in a session, load the `anthropic-skills:google-workspace` skill and its Sheets reference.

## Tabs

| Tab            | sheetId    | Role                                                                                                |
| -------------- | ---------- | --------------------------------------------------------------------------------------------------- |
| Tracker        | 0          | One row per company; the source of truth                                                            |
| Followups      | 1779998132 | Filled by the template script: Company, Title, Last Status, Days Elapsed, Followed Up (Yes/No/Skip) |
| Customizations | 510348525  | Dropdown lists and follow-up schedule                                                               |
| StatusHistory  | 219605517  | Script log: Timestamp, Company, Title, Old Status, New Status                                       |
| Metrics        | 977074397  | Pivots and charts over Tracker C and J                                                              |

## Tracker columns

| Col | Header             | Values                                                                                                                |
| --- | ------------------ | --------------------------------------------------------------------------------------------------------------------- |
| A   | Company            | Text                                                                                                                  |
| B   | Title              | Program or role name                                                                                                  |
| C   | Status             | Dropdown from `Customizations!A2:A`: Pending, Applied, Recruiter Screen, Interview, Rejected, Ghosted, Dropped, Offer |
| D   | Job Posting Link   | Official posting when one exists                                                                                      |
| E   | Contact            | Name and email of a recruiter or engineer                                                                             |
| F   | Application Date   | Date; set when Status first becomes Applied                                                                           |
| G   | Interview Stage    | Dropdown from `Customizations!F2:F`                                                                                   |
| H   | Interviewer        | Text                                                                                                                  |
| I   | Notes              | Dated facts, see Writing rules                                                                                        |
| J   | Application Week   | Formula, see Writing rules                                                                                            |
| K   | Priority           | A, B or C (`Customizations!J2:J`)                                                                                     |
| L   | Opens              | Date applications open                                                                                                |
| M   | Deadline           | Date applications close; conditional formats flag it within 7 days and once passed while Status is Pending            |
| N   | Mode               | Onsite, Hybrid or Remote (`Customizations!L2:L`)                                                                      |
| O   | Location           | City                                                                                                                  |
| P   | Allowance          | Amount, Unpaid, or source-qualified text                                                                              |
| Q   | Practicum OK       | Yes, No or Unknown (`Customizations!N2:N`), from `practicum-fit-check`                                                |
| R   | `<Add New Column>` | Template placeholder; keep it as the last header                                                                      |

## Priority rubric

- **A**: AI/ML or data role at a company with a structured intern program.
- **B**: solid software role, or an A-type role with a practicum risk.
- **C**: generic IT, unverified company, or a fit that needs the company to bend.

## Row groups

Rows are kept in four groups, A before B before C inside each:

1. **Open now**: a posting is accepting applications.
2. **Watch**: no open posting yet, but the company has a program or past cycle.
3. **Contact directly**: no program found; reach out.
4. **Not applicable**: `practicum-fit-check` says Ruled out, or the posting closed.

## Posting status

The application system (Workday, Greenhouse, Lever, SmartRecruiters) is authoritative for whether a posting is open. Company careers sites and job boards copy it and lag: P&G's careers site showed "filled" while its Workday listing still accepted applications. When a Workday page renders empty, its JSON endpoint (`/wday/cxs/<tenant>/<site>/job/...`) carries `canApply`, `postedOn` and the full description. Record the application-system URL in D.

## Writing rules

- **Columns**: add new columns at R and move `<Add New Column>` right. Columns A–J stay where they are, because the template script and pivots read them by position.
- **Links**: open every URL before writing it to D and confirm it loads and shows what the note claims (an open posting, or an employer page). Prosple, Kalibrr, Glassdoor and Indeed refuse plain fetches, so check them in a browser (the Playwright tools). When no posting is open, link the employer's Prosple or careers page and say "no open postings" with the date; when nothing loads, leave D blank. Search results and job-board copies are leads, never links to record.
- **Dates**: write as `M/D/YYYY` strings; the sheet parses them to dates.
- **Formulas**: every data row carries `=IF(Fn,WEEKNUM(Tracker!Fn,1),)` in J, where n is the row. Rewrite J for every affected row after a sort or an insert.
- **Notes**: short sourced facts, each with its date or cycle ("2026 cycle closed Apr 20"). Mark inferences as estimates ("expect Feb-Mar (est.)"). When D holds a job-board search page instead of a posting, say so in Notes. Use commas, colons and semicolons; no em dashes.
- **Status**: leave Status for the user, except `application-pipeline` setting Applied after the user confirms submission. API writes do not trigger the template script, so when you set Applied, also set F yourself; StatusHistory will not log the change.
- **Empty rows**: leave C blank on rows without a company, so Metrics counts only real entries.

## Sorting

1. Read `Tracker!A:A` to find the last company row.
2. Write integer sort keys into R for rows 2..last.
3. In one `update_spreadsheet` batch: `sortRange` over rows 2..last and columns A–AA by R ascending, clear R for those rows, and rewrite the J formulas for each row.
4. Read the rows back and check the order.

The sheet's basic filter keeps a saved sort on F; re-applying it from the filter menu undoes the group order. Mention this when you sort.

## Verify

After every write, read the touched range back with `get_values` and check values, dates and dropdown values against this file.
