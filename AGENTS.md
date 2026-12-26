# Project instructions

These rules apply to the entire repository and should be followed by contributors and coding agents.

## Before changing code
- Read `README.md` and the relevant documents in `docs/`.
- Inspect the existing implementation before proposing a rewrite.
- Keep changes focused; do not introduce unrelated refactors.
- Preserve working behavior unless the task explicitly asks to change it.
- Do not invent project requirements, personal events, quotes, dates, or statistics.

## Product principles
- This is a private, personal year-in-review experience made as a gift.
- The experience should feel intimate, warm, thoughtful, and polished rather than like a generic dashboard.
- Prefer a small number of carefully composed scenes over many filler pages.
- The experience is scene-based and full-screen: avoid ordinary long-page scrolling unless explicitly requested.
- Motion should support storytelling and orientation, not distract from content.

## Visual direction
- Follow the design guidance in `docs/DESIGN.md`.
- Keep the interface minimal and restrained.
- Use the established SIGNAL × SYSTEM direction and red accent sparingly.
- Avoid excessive glow, noisy textures, heavy glass effects, and decorative clutter.
- Maintain readable contrast, responsive layouts, and reduced-motion support.

## Privacy and content
- Follow `docs/PRIVACY.md strictly.
- Treat personal messages, exports, names, dates, and relationship details as private.
- Never commit raw chat exports, message dumps, credentials, or private source material.
- Never publish personal content to the website or GitHub without explicit approval.

## Implementation
- Preserve the existing stack and conventions unless a task explicitly authorizes a migration.
- Keep components reusable but do not over-engineer a small experience.
- Prefer clear names and simple composition.
- Do not add dependencies for functionality that can be implemented cleanly with the current stack.
- Test the production build after meaningful code changes and report any checks that could not be run.

## Git hygiene
- Do not add generated build output, local environment files, caches, or secrets.
- Do not create noisy commits, artificial change history, or unrelated files.
- Keep documentation accurate and update it when an agreed project decision changes.
