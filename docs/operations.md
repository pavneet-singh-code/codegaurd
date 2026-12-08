# Operations

This guide describes the runtime behavior of the current application. It is not a production deployment recipe; the repository does not include a container, process manager, or deployment configuration.

## Start and stop

1. Start MongoDB using your local service or MongoDB provider.
2. Start the API with `npm run dev` (development) or `npm start` from `backend/`.
3. Start the frontend with `npm run dev` from `frontend/` for local development.
4. Stop each foreground process with Ctrl+C.

The API health endpoint is `GET /api/health`. The backend creates `UPLOAD_DIR` at startup and exits if `JWT_SECRET` is missing or shorter than 16 characters, or if MongoDB cannot connect.

## Persistent data

MongoDB stores account, assignment, submission metadata, and analysis records. Submitted source files live separately under `UPLOAD_DIR`, organized by assignment. Back up both MongoDB and this directory if submissions and reports must be retained. Restoring only one may leave database metadata pointing to missing files or files without corresponding records.

## Runtime behavior and capacity

Analysis runs synchronously in the request and compares all unique pairs of latest submissions. Pair count grows as `n(n-1)/2` for `n` students. Results are embedded in a single analysis document. This is designed for relatively small classes; the repository does not implement a background queue or large-class scaling mechanism.

The default upload cap is 256 KiB per file. Upload size can be changed with `MAX_FILE_SIZE_BYTES`. Local disk capacity and MongoDB document limits also constrain practical operation.

## Operational checks

- Confirm MongoDB is reachable using `MONGODB_URI`.
- Check `GET /api/health` for an API response.
- Confirm frontend `VITE_API_URL` targets the API and that its browser origin is allowed by `CORS_ORIGIN`.
- Ensure the backend process can write to `UPLOAD_DIR` and that the directory is included in backups.
- Keep `JWT_SECRET` private and stable for the intended token lifetime.
