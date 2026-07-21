# Dr. Ito Medical Apps Developer Kit

This repository is the shared developer kit for Dr. Ito medical applications.

It centralizes the common rules, prompts, clinical logic notes, design guidance,
and testing guidance used across future medical app development.

## How To Use

- Read `docs/DeveloperKit.md` before starting a new app.
- Use `src/medical-ui/` for shared design tokens and reusable React UI components.
- Read `docs/ComponentGuide.md` before implementing shared UI.
- Use `prompt-templates/` when asking Codex to create or update apps.
- Store shared clinical logic references in `clinical/`.
- Follow `docs/TestSuiteGuide.md` and `tests/README.md` for test planning.

## Package Scripts

- `npm run lint`: validates design-system structure and unsafe CSS patterns.
- `npm run build`: copies `src/medical-ui` into `dist/medical-ui`.
- `npm test`: validates required tokens, component exports, and responsive CSS hooks.
