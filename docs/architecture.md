# Architecture

CodeGuard has a React single-page frontend, an Express JSON API, MongoDB persistence through Mongoose, and local filesystem storage for uploaded source files.

```mermaid
flowchart LR
  Browser[React + Vite frontend] -->|HTTP JSON and bearer JWT| API[Express API]
  API --> Routes[Routes and validation]
  Routes --> Auth[Authentication and role middleware]
  Auth --> Controllers[Controllers]
  Controllers --> Models[Mongoose models]
  Models --> DB[(MongoDB)]
  Controllers --> Storage[File storage service]
  Storage --> Uploads[(Upload directory)]
  Controllers --> Analysis[Analysis service]
  Analysis --> Detector[Tokenizer, fingerprints, similarity, regions]
  Analysis --> Models
```

## Request flow

1. The frontend sends requests through the Axios client in `frontend/src/services/api.js`. It reads the JWT from local storage and attaches it as a bearer token.
2. Express applies CORS and JSON parsing, then mounts application routes at `/api`.
3. Routes validate request data and apply authentication and role middleware before invoking controllers.
4. Controllers read or write MongoDB documents and call services for file handling and analysis.
5. A shared error handler maps known validation, upload, and application errors into a consistent JSON error object.

## Analysis flow

The analysis service selects the latest submission per student, reads the source text, tokenizes and fingerprints each file, then compares all unique pairs. Analysis is synchronous in the API request. The analysis record stores its threshold, parameters, metrics, and pair statuses. Pair-detail requests reread the source files and recompute exact matching token regions for display.

## Persistence and file handling

MongoDB stores users, assignments, submission metadata, and analyses. Source files are written under `UPLOAD_DIR`, in assignment-specific directories and with generated filenames. Paths are resolved under the upload root before reads, and source files are never executed. See [Data model](data-model.md) for document fields and relationships.

## Authentication boundaries

JWTs use HS256 and include the user ID and role. Authentication middleware loads the user from MongoDB; controllers and middleware enforce roles and assignment ownership. Analysis records are available to the professor who requested them. The frontend's current token storage is local storage.
