# Environment and Local Setup

## Requirements

- Node.js 18 or later
- npm
- A running MongoDB server

The repository contains separate packages in `backend/` and `frontend/`; install dependencies in each directory.

## Backend setup

```bash
cd backend
npm install
cp .env.example .env
```

Set `JWT_SECRET` to a random string with at least 16 characters. Then run:

```bash
npm run dev
```

The backend connects to MongoDB before listening. Defaults are port `5000` and database URI `mongodb://127.0.0.1:27017/codeguard`.

## Frontend setup

In another terminal, from the repository directory:

```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```

The default API base URL is `http://localhost:5000/api`. Configure a different base URL with `VITE_API_URL`, including the `/api` path.

## Variables

| Variable | Default | Notes |
|---|---|---|
| `PORT` | `5000` | Express listen port |
| `MONGODB_URI` | `mongodb://127.0.0.1:27017/codeguard` | MongoDB connection string |
| `JWT_SECRET` | None | Required; at least 16 characters |
| `JWT_EXPIRES_IN` | `1d` | JWT expiration accepted by `jsonwebtoken` |
| `UPLOAD_DIR` | `backend/uploads` | Resolved relative to the backend config file when unset; configured paths are resolved by Node |
| `MAX_FILE_SIZE_BYTES` | `262144` | Upload limit, in bytes (256 KiB) |
| `CORS_ORIGIN` | `http://localhost:5173` | Comma-separated exact allowed origins |
| `PROFESSOR_INVITE_CODE` | Empty | If non-empty, required during professor registration |
| `DEFAULT_THRESHOLD` | `0.6` | Default analysis threshold from 0 to 1 |
| `KGRAM_SIZE` | `5` | Detector token-group size |
| `WINNOW_WINDOW` | `4` | Detector fingerprint window |
| `MIN_FINGERPRINTS` | `5` | Minimum fingerprints for a reliable comparison |
| `VITE_API_URL` | `http://localhost:5000/api` | Frontend API base URL; include `/api` |

The backend loads variables from `backend/.env`; the frontend example is `frontend/.env.example`. Never commit real secrets or local `.env` files. For production, use a strong secret and restrict CORS to the deployed frontend origin.
