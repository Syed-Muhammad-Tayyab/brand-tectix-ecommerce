# Contributing to Brand Tectix — E-Commerce

Developed by Syed Muhammad Tayyab

Thanks for helping improve this project.

## Workflow
1. Fork the repo and branch from `main`: `git checkout -b feat/short-name`
2. Keep changes focused: one feature or fix per pull request.
3. Use [Conventional Commits](https://www.conventionalcommits.org): `feat:`, `fix:`, `style:`, `docs:`, `refactor:`.
4. Open a pull request using the template and attach screenshots for visual changes.

## Code style
- 2-space indentation, LF line endings (enforced by `.editorconfig` and `.gitattributes`).
- CSS: use the design tokens in `:root` and keep component class names prefixed with `bt-`.
- JS: keep `site.js` dependency-free. GSAP and Three.js are optional enhancements, so the page must still work without them.
- Respect `prefers-reduced-motion` for any new animation.
- Mark editable copy with `data-cms="section.key"` so the CMS can manage it.

## Before you open a PR
- The page works when opened from disk and when served.
- No console errors on desktop or mobile.
- `node --check assets/js/site.js` passes.
