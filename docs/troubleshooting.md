# Troubleshooting

## Backend exits before listening

- Check that `JWT_SECRET` exists in `backend/.env` and contains at least 16 characters.
- Check that MongoDB is running and `MONGODB_URI` is reachable.
- Inspect the backend terminal for the reported connection or startup error.

## Frontend cannot reach the API

- Confirm the backend is running on the expected port; `GET http://localhost:5000/api/health` should return `{ "status": "ok" }` with default settings.
- Set `VITE_API_URL` to the API base URL, including `/api`, in `frontend/.env`.
- If the browser reports a CORS error, add the exact frontend origin to backend `CORS_ORIGIN` (comma-separated for multiple origins), then restart the backend.

## Login or authorization problems

- A 401 means the token is missing, invalid, or expired. Sign in again; the frontend clears its stored token after an authenticated 401.
- A 403 usually means the account role or assignment ownership does not allow the action.
- If professor registration is rejected, check whether `PROFESSOR_INVITE_CODE` is set and supply the matching code.

## Upload rejected

- Confirm the file extension matches the assignment language: `.java` for Java or `.py` for Python.
- Upload one non-empty UTF-8 source file using the `file` multipart field.
- Check `MAX_FILE_SIZE_BYTES`; the default is 262,144 bytes (256 KiB).
- A 409 duplicate-submission response means the file matches the student's latest upload.
- A closed assignment or disallowed late submission prevents uploads.

## Analysis unavailable or fails

- An assignment needs at least two students with submissions before analysis can run.
- Analysis is synchronous. Large classes may take longer because all unique pairs are compared.
- Pair-detail reports reread source files from `UPLOAD_DIR`. Confirm that the directory exists, remains writable, and has not been removed since submissions were made.

## `npm test` is unavailable

The backend package currently has no test script or declared test-runner dependencies. See [Testing](testing.md) for the checked-in test files and current status.
