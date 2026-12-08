# Data Model

MongoDB documents are defined as Mongoose models in `backend/src/models/`. Mongo IDs are used for references. Mongoose timestamps add `createdAt` and `updatedAt` to the main models.

## User

Collection: `users`.

| Field | Meaning |
|---|---|
| `name` | Required display name, maximum 100 characters |
| `email` | Required, lower-cased, unique email |
| `password` | Required bcrypt hash; excluded from normal queries and JSON output |
| `role` | `PROFESSOR` or `STUDENT` |

## Assignment

Collection: `assignments`.

| Field | Meaning |
|---|---|
| `title` | Required title, maximum 150 characters |
| `description` | Optional text, maximum 5,000 characters |
| `programmingLanguage` | `java` or `python` |
| `professor` | Reference to the owning user; indexed |
| `deadline` | Required date used for deadline checks |
| `allowLateSubmissions` | Whether uploads after the deadline are accepted; defaults to `true` |
| `status` | `OPEN` or `CLOSED`; defaults to `OPEN` |

## Submission

Collection: `submissions`.

| Field | Meaning |
|---|---|
| `assignment`, `student` | References to the assignment and submitting user |
| `version` | Positive version number for that student and assignment |
| `originalFilename` | Sanitized client filename for display |
| `storedFilename`, `filePath` | Internal generated filename and relative storage path |
| `contentHash` | SHA-256 used to reject an identical latest upload |
| `programmingLanguage` | `java` or `python` |
| `submittedAt`, `isLate` | Server timestamp and deadline result |
| `status` | `SUBMITTED` for current version or `SUPERSEDED` for older versions |

A unique compound index on `(assignment, student, version)` prevents duplicate version numbers. An index on `(student, submittedAt)` supports student history. `filePath`, `storedFilename`, and `contentHash` are removed from ordinary JSON output.

## Analysis and result

Collection: `analyses`. Each analysis references an assignment and the professor who requested it. It stores the threshold, detector parameters (`kgramSize`, `windowSize`, `minFingerprints`), status (`RUNNING`, `COMPLETED`, or `FAILED`), submission/pair counts, flagged count, and completion time.

Each embedded result references two submissions and two users, and stores `similarityScore`, Jaccard similarity, directional coverage values, fingerprint counts, and status (`REVIEW_REQUIRED` or `NOT_FLAGGED`). The score is the larger of the two directional coverage values. Analyses store these results in one MongoDB document.

## Relationships

```mermaid
erDiagram
  USER ||--o{ ASSIGNMENT : owns
  USER ||--o{ SUBMISSION : submits
  ASSIGNMENT ||--o{ SUBMISSION : receives
  ASSIGNMENT ||--o{ ANALYSIS : analyzed_in
  USER ||--o{ ANALYSIS : requests
  ANALYSIS ||--o{ RESULT : contains
  SUBMISSION ||--o{ RESULT : compared
```

Source text itself is stored on disk under the configured upload directory, not in MongoDB.
