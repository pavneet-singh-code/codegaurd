# API Reference

The Express API is mounted under `/api`. JSON requests use `Content-Type: application/json`. Authenticated requests must include `Authorization: Bearer <token>`. Upload routes use `multipart/form-data` with one file in the `file` field.

The health check is `GET /api/health` and returns `{ "status": "ok" }`.

## Authentication

| Method | Path | Access | Purpose |
|---|---|---|---|
| POST | `/api/auth/register` | Public | Create a professor or student account; returns `{ token, user }` |
| POST | `/api/auth/login` | Public | Sign in; returns `{ token, user }` |
| GET | `/api/auth/me` | Signed in | Return the current user |
| PATCH | `/api/auth/me` | Signed in | Update the current user's name |
| POST | `/api/auth/change-password` | Signed in | Change password using current and new password |

Registration accepts `name`, `email`, `password`, and `role` (`PROFESSOR` or `STUDENT`). Professor registration also accepts `inviteCode` when `PROFESSOR_INVITE_CODE` is configured. Passwords must be 8–72 characters.

## Assignments

| Method | Path | Access | Purpose |
|---|---|---|---|
| POST | `/api/assignments` | Professor | Create an assignment |
| GET | `/api/assignments` | Signed in | List own assignments for professors, all assignments for students |
| GET | `/api/assignments/:id` | Signed in | Get assignment details |
| PUT | `/api/assignments/:id` | Owning professor | Update assignment fields |
| PATCH | `/api/assignments/:id/close` | Owning professor | Close assignment |

Creation requires `title`, `programmingLanguage` (`java` or `python`), and ISO `deadline`. `description` and `allowLateSubmissions` are optional. Lists accept `status=OPEN|CLOSED`, `page`, and `limit`. Assignment language cannot be changed after submissions exist.

## Submissions

| Method | Path | Access | Purpose |
|---|---|---|---|
| POST | `/api/assignments/:id/submissions` | Student | Upload a submission (`file` field) |
| GET | `/api/assignments/:id/submissions` | Student or owning professor | List own history or assignment submissions |
| GET | `/api/submissions/mine` | Student | List own submissions across assignments |
| GET | `/api/submissions/:id` | Owning student or professor | Get submission metadata and source text |
| GET | `/api/submissions/:id/versions` | Owning student or professor | List versions for the same student and assignment |

Professor assignment lists show the current version per student by default; `allVersions=true` includes older versions. Student lists are limited to the student's own submissions. Uploads accept a single `.java` or `.py` file, require UTF-8 text, and use the configured upload size limit. Duplicate content matching the student's latest submission is rejected.

## Analysis and reports

| Method | Path | Access | Purpose |
|---|---|---|---|
| POST | `/api/assignments/:id/analyze` | Owning professor | Analyze current submissions |
| GET | `/api/assignments/:id/analyses` | Owning professor | List analyses for an assignment |
| GET | `/api/analyses` | Professor | List recent analyses |
| GET | `/api/analyses/:id` | Requesting professor | Get analysis summary |
| GET | `/api/analyses/:id/results` | Requesting professor | List, sort, and filter pairs |
| GET | `/api/analyses/:id/results/:resultId` | Requesting professor | Get matching regions and source excerpts |
| GET | `/api/analyses/:id/report.csv` | Requesting professor | Download CSV report |

Analysis accepts optional `threshold` (0–1), `kgramSize` (2–20), and `windowSize` (1–20). At least two students must have submitted. Result queries support `threshold`, `status=REVIEW_REQUIRED|NOT_FLAGGED`, `sort`, `order=asc|desc`, `page`, and `limit`. Sort keys are `similarityScore`, `jaccard`, `coverageA`, `coverageB`, and `sharedFingerprintCount`.

## Statistics

| Method | Path | Access | Purpose |
|---|---|---|---|
| GET | `/api/stats/professor` | Professor | Assignment, submission, analysis, student, and similarity summaries |
| GET | `/api/stats/student` | Student | Assignment progress, deadlines, and submission activity |

## Errors and pagination

Errors use `{ "error": { "code": "...", "message": "...", "details": [] } }`; `details` is present when validation provides field-level errors. Common status codes include 400 for malformed requests, 401 for missing or invalid authentication, 403 for role/ownership/deadline restrictions, 404 for missing resources, 409 for conflicts, 413 for oversized uploads, 415 for unsupported or mismatched file types, and 422 for validation failures.

Paginated collection responses include a `pagination` object. Defaults are applied by the endpoint; result lists default to 25 and recent analyses default to 5.
