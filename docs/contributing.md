# Contributing

This repository contains a Vite React frontend and an Express/Mongoose backend. Keep changes aligned with the behavior documented in the [API](api.md), [data model](data-model.md), and [architecture](architecture.md) guides.

## Before changing code

- Identify whether a change belongs in the frontend, API route/controller, service, or model.
- Preserve role and ownership checks for professor and student data.
- Keep file-system operations inside `backend/src/services/fileStorage.js`; do not execute uploaded source files.
- Update relevant documentation when routes, fields, configuration, or workflows change.

## Local workflow

1. Install and configure the backend and frontend as described in [Environment](environment.md).
2. Run the backend with `npm run dev` from `backend/`.
3. Run the frontend with `npm run dev` from `frontend/`.
4. For frontend changes, `npm run build` from `frontend/` checks that the Vite production bundle compiles.

The backend package currently has no lint, build, or test script. Test files are present, but their runner and test dependencies are not declared in `backend/package.json`; see [Testing](testing.md).

## Code and documentation guidance

- Use the existing CommonJS style in the backend and ES modules/JSX in the frontend.
- Validate external input at the route boundary and return errors through the existing `ApiError`/error middleware pattern.
- Avoid adding claims to the README or docs that are not implemented. Keep user-facing similarity language clear that a flag requests review and does not prove plagiarism.
- Do not commit `.env` files, secrets, generated builds, or uploaded student source files.
