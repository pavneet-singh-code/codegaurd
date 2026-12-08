# Testing

The repository contains backend test source under `backend/tests/`, including unit tests for tokenization, fingerprinting, similarity, and detection, plus API tests and Java/Python fixtures. API test helpers are written to use MongoDB Memory Server.

## Current runner status

The checked-in `backend/package.json` defines only `start` and `dev`; it does not define a `test` script or declare Jest, Supertest, or MongoDB Memory Server. The test files therefore cannot be run with `npm test` from the current package configuration. The frontend package also has no automated test script.

Do not treat the presence of test files as evidence that the suite currently passes. To enable it, the project needs an agreed test runner and its dependencies added to the backend package, followed by a script that loads `tests/setup.js` and executes the unit/API suites. No specific runner command is documented until that setup exists.

## Available checks

The frontend defines a production build check:

```bash
cd frontend
npm run build
```

This checks that Vite can compile the frontend; it does not execute behavioral tests. No backend lint, build, or test command is currently defined in `backend/package.json`.
