# Privacy and source material

## Core rule

Personal source material is private by default. Analysis of private material does not grant permission to publish it.

## Telegram export

A private Telegram JSON export may be used as source material for researching the year and extracting possible:
- events and milestones;
- dates and timelines;
- short quotations;
- recurring themes;
- high-level statistics;
- story ideas.

The export is not website content and must not be treated as public project data.

## Never commit or publish without explicit approval

- Raw Telegram JSON exports.
- Full message histories or message dumps.
- Private conversations or screenshots.
- Personal photos or other private attachments.
- Names, dates, quotations, or relationship details that have not been approved for publication.
- Credentials, tokens, cookies, or local environment files.

This rule applies to Git history, branches, issues, pull requests, build artifacts, and the deployed website.

## Approval workflow

1. Analyze source material privately.
2. Prepare a proposed selection of events, quotes, dates, or statistics.
3. Show the proposed content for review.
4. Publish only the items explicitly approved by the user.
5. Keep the public website limited to the approved, necessary content.

When in doubt, leave the material out and ask.

## Data minimization

- Prefer short, carefully selected excerpts over complete conversations.
- Do not expose third-party personal information unnecessarily.
- Do not include private context merely because it is available in the source.
- Avoid adding personal details to metadata, filenames, commit messages, or public issue discussions.

## Repository hygiene

Before committing changes, check for accidental inclusion of exports, attachments, secrets, and generated files. If private source material is accidentally committed, stop and notify the user; do not assume deleting the file in a later commit removes it from Git history.
