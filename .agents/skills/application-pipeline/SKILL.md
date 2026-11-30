---
name: application-pipeline
description: Take one internship posting from fit check to tailored CV, letter, and a tracker update after you submit.
disable-model-invocation: true
argument-hint: "<posting URL or company name>"
---

# Application Pipeline

Runs one application end to end by chaining the existing skills. The user submits; this pipeline prepares everything and records the result.

Load `internship-context` for the tracker rules.

## Steps

1. **Posting.** Fetch the posting from the URL argument, or find the company's tracker row and its link. When there is no posting, as for a company in the Contact directly group, the application is a cold outreach. Done when you hold the posting text, or the user has confirmed it is an outreach. If you cannot fetch the posting, ask the user to paste it.

2. **Fit gate.** Run `practicum-fit-check`. On Ruled out, stop and report why, unless the user says to continue. On Risky, carry its questions into step 5.

3. **Match.** Run `job-description-analyzer` on the posting against `cv/cv.yaml`. Keep its top requirements and gaps for the next steps.

4. **CV.** Run `tailored-resume-generator`, which writes `cv/custom/<slug>.yaml` and renders `cv/custom/output/<slug>.pdf`. Done when the PDF exists.

5. **Letter.** Run `cover-letter-generator` for a posting, or `cold-email-writer` for an outreach. Put the Risky questions from step 2 in the letter or email where they read naturally, or list them separately for the interview.

6. **Voice.** Pass the letter or email through `writing-style`, then `humanizer`.

7. **Review.** Show the user the PDF path, the letter or email, and any form answers from `application-form-filler` when the application has a form. The user submits the application; stop here until they confirm it is sent.

8. **Record.** After the user confirms submission, update the company's tracker row, adding it through `company-research` when it is missing: Status `Applied`, Application Date today, J formula present, and Notes prepended with `<YYYY-MM-DD>: applied, CV <slug>.pdf`. Read the row back.

## Output

A closing summary listing each artifact path, the fit verdict, and the tracker row as written.
