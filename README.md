# CodeGuard

CodeGuard is a web app for managing programming assignments and reviewing similarities between student submissions. Professors create and manage assignments, then analyze submissions. Students submit source files, view their submission history, and track progress.

Similarity results are intended for human review and do not prove plagiarism. The detector compares token fingerprints and can show matching code regions. It supports individual `.java` and `.py` files; uploaded code is read as text and is not executed.

## What it does

- Uses professor and student accounts with role-based access.
- Lets professors create, update, and close assignments, set deadlines, and choose whether to accept late submissions.
- Lets students upload Java or Python files, submit new versions, and review their own submission history.
- Compares the latest submission from each student in an assignment. Results include similarity scores and pairs marked for review based on a configurable threshold.
- Shows matching code in reports and provides CSV export for analysis results.

The detector normalizes code into tokens, creates fingerprints, and compares them pairwise. Formatting and identifier names have less effect on comparisons, but structurally similar or short programs can still score highly. Review the source and assignment context before drawing conclusions.

## Stack

- Frontend: React 18, Vite, Tailwind CSS
- Backend: Node.js, Express, MongoDB with Mongoose
- Authentication: JWT, with passwords hashed using bcrypt

## Requirements

Node.js 18+, npm, and a running MongoDB instance. The backend defaults to `mongodb://127.0.0.1:27017/codeguard`.

## Run locally

Start MongoDB. In one terminal, configure and start the backend:

```bash
cd backend
npm install
cp .env.example .env
# Set JWT_SECRET in .env to a random string of at least 16 characters.
npm run dev
```

In a second terminal, start the frontend:

```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```

The API runs at `http://localhost:5000`; the Vite development server runs at `http://localhost:5173`. The frontend API base URL is configured with `VITE_API_URL` in `frontend/.env`.

## Configuration

Backend settings are documented in `backend/.env.example`. Common options include:

- `MONGODB_URI` for the database connection
- `JWT_SECRET` and `JWT_EXPIRES_IN` for authentication tokens
- `UPLOAD_DIR` and `MAX_FILE_SIZE_BYTES` for uploaded source files
- `CORS_ORIGIN` for allowed frontend origins
- `PROFESSOR_INVITE_CODE` to require a code when registering professor accounts
- `DEFAULT_THRESHOLD`, `KGRAM_SIZE`, and `WINNOW_WINDOW` for similarity analysis defaults

The frontend's `.env.example` contains the default API URL. Do not commit real `.env` files or secrets.

For the full documentation set, start at the [documentation index](docs/README.md).
