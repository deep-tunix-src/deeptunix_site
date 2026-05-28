# Agent Configuration: Next.js + Node.js

Use this file as the project operating guide for coding agents working in this repository.

## Project Baseline

- Framework: Next.js 16 App Router.
- Language: TypeScript.
- Runtime stack: React 19, Node.js, npm.
- Styling: Tailwind CSS v4 through `@tailwindcss/postcss`.
- Linting: ESLint 9 with `eslint-config-next`.
- Source root: `src/`.
- Import alias: `@/*`.

Before changing framework behavior, inspect the installed documentation and package versions in this repo. Next.js changes quickly, and local `node_modules` is the source of truth for this project.

## Required Commands

Run these checks before considering work complete:

```bash
npm run lint
npm run build
```

Use the development server for manual verification:

```bash
npm run dev
```

Do not commit or recommend code that only works in development. Production build success matters.

## File And Architecture Rules

- Put application routes, layouts, templates, loading UI, and error UI under `src/app`.
- Keep reusable UI in `src/components`.
- Keep shared server utilities in `src/lib`.
- Keep TypeScript types in `src/types` when they are shared across multiple modules.
- Keep route-specific helpers close to the route unless they are reused.
- Prefer small, explicit modules over broad utility files.
- Use the `@/*` alias for imports from `src`.
- Do not introduce a second package manager. This project uses npm and `package-lock.json`.

## Next.js App Router Rules

- Use Server Components by default.
- Add `"use client"` only when a component needs browser APIs, React state, effects, refs, event handlers, or client-only libraries.
- Keep data fetching in Server Components, route handlers, or server actions unless there is a clear client-side reason.
- Use `next/link` for internal navigation.
- Use `next/image` for local or configured remote images.
- Use `next/font` for fonts instead of external stylesheet imports.
- Define metadata through the App Router metadata API where possible.
- Use `loading.tsx`, `error.tsx`, and `not-found.tsx` for route-level states when relevant.
- Do not use legacy Pages Router patterns such as `getServerSideProps`, `getStaticProps`, or `pages/api`.

## React Rules

- Treat props and state as immutable.
- Keep components focused on one responsibility.
- Prefer composition over global state.
- Avoid unnecessary `useEffect`; derive values during render when possible.
- Memoize only when there is a measured or obvious reason.
- Do not suppress React, TypeScript, or ESLint errors without documenting why.
- Keep client components as shallow as practical so most rendering can stay on the server.

## Node.js And Backend Rules

- Use route handlers under `src/app/api/**/route.ts` for HTTP APIs.
- Validate all external input at the boundary before using it.
- Never trust request body, query string, cookies, headers, environment variables, or third-party API responses.
- Return consistent JSON error shapes from APIs.
- Use proper HTTP status codes.
- Keep secrets in environment variables. Never hard-code tokens, keys, passwords, or private URLs.
- Do not expose server-only values to client components.
- Use `server-only` for modules that must never be imported by the client when appropriate.
- Prefer async/await with explicit error handling.
- Avoid long-running blocking work in request handlers.

## TypeScript Rules

- Prefer precise types over `any`.
- Use `unknown` for untrusted data until it is validated.
- Export types intentionally; avoid leaking internal implementation details.
- Keep public function signatures explicit when they cross module boundaries.
- Use discriminated unions for state machines and variant data.
- Avoid non-null assertions unless the invariant is obvious and local.

## Styling Rules

- Use Tailwind utilities for styling unless a component clearly needs another approach.
- Keep global CSS limited to tokens, base styles, and framework-level setup.
- Build responsive layouts intentionally for mobile and desktop.
- Avoid text overflow, overlapping UI, and layout shift.
- Prefer accessible contrast, visible focus states, semantic HTML, and keyboard navigation.

## Security And Reliability

- Validate and sanitize user-generated content before rendering.
- Do not use `dangerouslySetInnerHTML` unless the content is trusted or sanitized.
- Handle empty, loading, error, and success states for user-facing data.
- Avoid logging secrets or personally identifiable information.
- Keep dependency additions minimal and justified.
- Check package health before adding new dependencies: maintenance, size, license, and fit.

## Testing And Verification

- For small UI changes, run lint and build.
- For shared logic, add or update focused tests if a test framework exists.
- For API or data validation changes, test success and failure paths.
- For visual changes, verify responsive behavior manually in the browser.
- If a command cannot be run, record the reason clearly in the final response.

## Git And Change Discipline

- Keep changes scoped to the requested task.
- Do not rewrite unrelated files.
- Do not remove generated or user-authored work unless asked.
- Do not run destructive git commands such as reset, checkout, or clean unless explicitly requested.
- Preserve `package-lock.json` when dependencies change.

## Documentation Expectations

- Update README or inline docs when behavior, setup, or commands change.
- Keep comments rare and useful.
- Prefer self-explanatory names over explanatory comments.
- Document non-obvious decisions near the code that depends on them.

## Completion Checklist

Before handing off:

- Code is formatted consistently with the project.
- `npm run lint` passes.
- `npm run build` passes.
- New dependencies are necessary and recorded in `package-lock.json`.
- User-facing behavior has been manually checked when relevant.
- Any remaining risks or skipped checks are stated clearly.
