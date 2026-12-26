# Development guide

## Stack

- React
- Vite
- Framer Motion
- CSS
- lucide-react

Keep the existing stack unless a migration is explicitly requested.

## Architecture principles

- Build the experience around discrete full-screen scenes.
- Keep scene content separate from shared navigation and global settings.
- Keep theme and music preferences in a clear, centralized place.
- Prefer small components with explicit responsibilities.
- Avoid adding abstraction layers that do not solve a real problem.

## Styling

- Prefer shared CSS variables for colors, spacing, typography, and recurring effects.
- Keep responsive rules close to the components or styles they affect.
- Avoid one-off overrides that accumulate and conflict.
- Test both light and dark appearances when changing shared styles.

## Animation

- Use Framer Motion for transitions and coordinated scene movement.
- Avoid animating expensive properties continuously.
- Do not block user input while decorative animations run.
- Respect reduced-motion preferences.

## Accessibility and usability

- All interactive controls must be keyboard accessible.
- Provide visible focus states.
- Use semantic buttons and links.
- Give icon-only controls accessible labels.
- Maintain sufficient color contrast.
- Ensure music can be stopped or muted easily.

## Performance

- Keep dependencies lean.
- Avoid unnecessary rerenders and continuously running effects.
- Optimize large images and other media before adding them.
- Avoid loading media that is not needed for the current experience.
- Keep animation smooth on ordinary mobile hardware.

## Build and deployment

- Use the repository's existing package manager and lockfile.
- Run the production build after meaningful implementation changes.
- Preserve GitHub Pages compatibility and the existing GitHub Actions deployment configuration.
- Do not commit local build output unless the deployment setup explicitly requires it.

## Change discipline

- Inspect the relevant files before editing.
- Make the smallest complete change that solves the task.
- Do not replace working code with a speculative rewrite.
- Update documentation when an agreed architectural or product decision changes.
- Summarize changed files and checks performed after implementation.
