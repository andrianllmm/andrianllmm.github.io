---
name: followup-drafter
description: Draft follow-up emails for internship applications that are due, based on the tracker's follow-up schedule.
disable-model-invocation: true
---

# Follow-up Drafter

Drafts one follow-up per application that is due. The user sends them. Load `internship-context` for the tracker layout.

## Steps

1. **Due list.** Read the Followups tab. Its rows come from the template script, which runs only when the sheet is opened or edited in a browser, so it can be stale. Also compute the list yourself:
   - Take every Tracker row whose Status has a delay in the follow-up schedule (`Customizations!C2:D`).
   - Measure days since the latest StatusHistory timestamp for that company, or since its Application Date when there is none.
   - A row is due when those days reach the schedule's delay and its Followups entry is not marked Yes or Skip.

   Done when the two lists are reconciled and each due row has its company, title, status and days elapsed.

2. **Context.** For each due row, collect the contact (Tracker E), the application date, the role, and any interview notes in I. When E is empty, say so and draft to the company's careers inbox or recruiter, marked as needing an address.

3. **Draft.** Write each follow-up in the user's voice using `writing-style`:
   - Subject naming the role.
   - Two to four sentences: when they applied, one concrete thing they've done since or a specific reason for the company, and one clear question about next steps or the timeline.
   - For a Recruiter Screen or Interview status, thank the person for the conversation and mention one point from it, taken from Notes.

4. **Deliver.** When the Gmail connector is available, create each follow-up as a draft, never as a sent email. Otherwise list the drafts in chat, each with its recipient.

5. **Record.** After the user says which ones they sent, set Followed Up to `Yes` on the Followups tab for those rows and prepend `<YYYY-MM-DD>: followed up` to the Tracker note. Read the rows back.
