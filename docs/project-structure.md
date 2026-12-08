# Project Structure

```text
backend/
  src/
    app.js                 Express middleware and API mounting
    server.js              Startup, environment checks, DB connection
    config/                Environment and MongoDB connection
    controllers/           HTTP request handlers
    middleware/            Auth, validation, uploads, error handling
    models/                Mongoose schemas
    routes/                API routes and request validation
    services/              Analysis, file storage, plagiarism detector
    utils/                 Errors, async handling, CSV, pagination
  tests/                   Unit/API test source and fixtures
  uploads/                 Upload root placeholder
frontend/
  src/
    App.jsx                Route definitions
    components/            Shared UI and layout components
    context/               Authentication and statistics state
    pages/                 Application screens
    services/              Axios API client
  index.html
  vite.config.js
docs/                      Project documentation
README.md                  Short project overview and setup
```

## Backend modules

- `routes/` declares HTTP methods, paths, validators, and middleware.
- `controllers/` implements endpoint behavior and response shaping.
- `models/` defines MongoDB fields, validation, indexes, and JSON transforms.
- `services/analysisService.js` chooses latest submissions and runs pair comparisons.
- `services/plagiarism/` contains tokenization, fingerprinting, similarity metrics, and matching-region extraction.
- `services/fileStorage.js` writes and reads source files under the configured upload root.

## Frontend modules

- `App.jsx` defines public, authenticated, and role-specific routes.
- `pages/` contains screens for assignments, submissions, analysis, reporting, and account flows.
- `components/` contains shared navigation, layout, charts, and interface elements.
- `context/` provides account and statistics state.
- `services/api.js` configures Axios, bearer-token handling, and API error messages.
