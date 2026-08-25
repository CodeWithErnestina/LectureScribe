# Technical Requirements Document (TRD)
## LectureScribe

**Version:** 1.0
**Status:** Draft — stack/vendor choices marked ASSUMED are defaults, not final decisions
**Companion to:** LectureScribe PRD v1.0

---

## 1. System Overview

LectureScribe is composed of four stages, each mapping to a PRD user story:

```
[1. Upload]  -->  [2. Transcription (STT)]  -->  [3. Structuring (LLM)]  -->  [4. Delivery]
   client            async job                      async job                 client
```

Because stages 2–3 are not instant, the system is built around an **async job model** with client-side polling for status — not a single blocking request. This is required regardless of final stack choice, because most hosting platforms (serverless especially) impose execution time limits incompatible with a multi-minute synchronous request.

## 2. Architecture (Confirmed)

**Stack:** React (Vite) frontend, separate Node/Express backend — already scaffolded and confirmed working (health-check skeleton verified locally).

| Layer | Choice (confirmed) | Notes |
|---|---|---|
| Frontend | React (Vite) | Deployed on Vercel |
| Backend | Node/Express | Deployed on Render/Railway |
| Database | SQLite (dev) / Postgres (deployed) | Now required — stores Users, Lectures, sessions (not optional, since accounts are in scope) |
| File storage | Local disk (dev) / S3-compatible bucket (deployed) | Audio files only, discarded after processing |
| STT vendor | AssemblyAI | Confirmed — API key obtained |
| Auth | Session-based (see §3a) | New — required for account/library feature |
| Deployment | Vercel (frontend), Render/Railway (backend) | Two deploy targets — confirm CORS config between them |

## 3a. Authentication (New — required for accounts)

Two implementation paths, pick one before building:

| Approach | Pros | Cons |
|---|---|---|
| **Roll your own** (bcrypt password hashing + express-session or JWT) | Full control, no external dependency, good learning value for a student project | More code to get right (password reset, session expiry, security edge cases) |
| **Auth provider** (Firebase Auth, Clerk, Auth0 free tier) | Handles password hashing, sessions, and security best-practices for you — much less code | External dependency, another account/vendor to manage |

**Recommendation for a two-person student project:** an auth provider (Firebase Auth is free and well-documented) saves significant time versus rolling your own — authentication is easy to get subtly wrong (password storage, session fixation, token expiry). Reserve custom auth code for your own logic (lecture upload, notes), not for reimplementing login.

Either way, the backend needs:
- Middleware that checks a valid session/token on every protected route (`/api/lectures/*`)
- A way to get the current user's ID from the request, to scope all Lecture queries to that user

## 3. Why AssemblyAI (assumed default)

AssemblyAI offers transcription and an LLM layer (LeMUR) that can run summarization/structuring against the transcript through the same API. This collapses stages 2 and 3 into one vendor relationship, which simplifies:
- Error handling (fewer distinct failure sources to map to PRD §6.3's distinct error messages)
- Cost tracking (one bill, not two)

**Alternative path:** OpenAI Whisper API for transcription + a separate LLM call (e.g., GPT or Claude) for structuring. More flexible prompt control over note structure, at the cost of one more integration and one more failure mode to handle. Reasonable choice if you want tighter control over the notes format.

Decide this before writing any integration code — it changes your job pipeline shape.

## 4. Data Model

### 4.0 User record (New)

```
User {
  id: string (uuid)
  email: string (unique)
  passwordHash: string | null   // null if using an external auth provider
  displayName: string | null
  createdAt: timestamp
}
```

If using an auth provider (Firebase, Clerk, etc.), this table may just store a reference to the provider's user ID rather than a password hash — adjust based on §3a's choice.

### 4.1 Job / Lecture record

```
Lecture {
  id: string (uuid)
  userId: string (uuid)         // foreign key -> User.id — every lecture belongs to a user
  status: "queued" | "transcribing" | "structuring" | "done" | "failed"
  failureStage: "upload" | "transcription" | "structuring" | null
  failureMessage: string | null
  audioFileRef: string          // path or storage key
  originalFilename: string
  durationSeconds: number
  createdAt: timestamp
  updatedAt: timestamp
  transcript: string | null
  notes: NotesPayload | null
}
```

### 4.2 Notes payload

```
NotesPayload {
  title: string
  sections: [
    {
      heading: string
      bullets: string[]
    }
  ]
}
```

This schema is both your database shape and the expected output shape you'll prompt the LLM to return (if using a separate structuring call, request JSON matching this exactly).

## 5. API Surface

| Endpoint | Method | Auth required? | Purpose |
|---|---|---|---|
| `/api/auth/signup` | POST | No | Create account |
| `/api/auth/login` | POST | No | Sign in, return session/token |
| `/api/auth/logout` | POST | Yes | End session |
| `/api/lectures` | POST | Yes | Upload audio file, create Lecture record (scoped to current user), kick off job, return `id` |
| `/api/lectures` | GET | Yes | List current user's lectures (for the "My Library" screen) |
| `/api/lectures/:id` | GET | Yes | Return current Lecture record — must belong to requesting user |
| `/api/lectures/:id/download` | GET | Yes | Return notes as downloadable file |

Client polls `GET /api/lectures/:id` every few seconds while `status` is not `done` or `failed`. Every `/api/lectures/*` route must verify the Lecture's `userId` matches the authenticated user's ID — never trust a client-supplied user ID.

## 6. Upload Validation Rules

- Accept only `.mp3`, `.wav`, `.m4a` — validate by actual file content/MIME sniffing, not just file extension
- Reject files where duration exceeds the cap (~10 min) — requires reading audio metadata server-side before accepting, not trusting client-reported duration
- Reject files above a corresponding max size (derive from cap × reasonable bitrate, e.g., ~15–20MB ceiling)
- Return distinct error codes/messages for: wrong format, too long, too large, corrupt/unreadable file

## 7. Job Processing Flow

1. Client uploads file → server validates → stores file → creates Lecture record with `status: queued` → returns `id` immediately
2. Background process (can be a simple async function if not using a true job queue at this scale) picks up the job:
   - Set `status: transcribing` → call STT vendor → on success, store transcript, set `status: structuring`
   - Call structuring step (LLM or vendor's built-in layer) → on success, store notes, set `status: done`
   - On failure at either step, set `status: failed`, `failureStage`, and a specific `failureMessage`
3. Client polling reflects each transition in the UI

**Note on scale:** at demo/project scale, a simple in-process async handler is sufficient — a dedicated queue (e.g., BullMQ + Redis) is not necessary unless you expect concurrent multi-user load, but is worth naming as a "future work" item in your write-up.

## 8. Output / Download

**Format:** ASSUMED plain text or Markdown for v1 — simplest to generate reliably and still opens/pastes cleanly anywhere. Upgrade to PDF/DOCX only if time allows; treat as a stretch goal, not baseline scope.

- Copy-to-clipboard: serialize `NotesPayload` to a readable text block client-side
- Download: same serialization, served as a `.md` or `.txt` file attachment

## 9. Error Handling Matrix

| Failure point | User-facing message (example) |
|---|---|
| Unsupported file format | "Please upload an MP3, WAV, or M4A file." |
| File exceeds duration cap | "This file is longer than the 10-minute limit for this demo." |
| File corrupted/unreadable | "We couldn't read this audio file — please check it isn't corrupted." |
| Transcription API failure | "Transcription failed — please try again in a moment." |
| Structuring/LLM failure | "We transcribed your audio but couldn't generate notes — you can still view/download the raw transcript." |
| Network/timeout | "Connection issue — please check your network and retry." |

## 10. Non-Functional Requirements

- **Responsiveness:** UI must be usable at mobile viewport widths (test at ~375px), not just desktop
- **Deployment:** must run on a public, deployed URL — not localhost-only
- **Security (baseline):** validate file type by content not extension; do not execute or parse uploaded files as anything other than audio; sanitize filenames before storage
- **Security (auth):** passwords hashed (bcrypt or provider-managed), never logged or stored in plain text; sessions/tokens expire; every Lecture route checks ownership server-side, not just the client hiding the UI
- **Secrets management:** all API keys (STT vendor, LLM if separate, auth provider if used) in environment variables, never committed to source control

## 11. Testing Checklist

- [ ] Upload valid mp3/wav/m4a under cap → succeeds, status progresses correctly
- [ ] Upload file over duration cap → rejected with correct message
- [ ] Upload wrong format (e.g., .mp4 video) → rejected with correct message
- [ ] Upload corrupted file → rejected, not passed to STT
- [ ] Successful full pipeline → transcript and notes both viewable
- [ ] Simulate STT failure (e.g., invalid API key temporarily) → correct failure message shown
- [ ] Simulate structuring failure → transcript still accessible per §9
- [ ] Copy button copies expected content
- [ ] Download produces a valid, readable file
- [ ] Full flow tested on deployed link, on both desktop and mobile browser
- [ ] Test with one real (non-studio-clean) lecture recording, not just a clean sample
- [ ] Sign up, log out, log back in — session persists correctly
- [ ] A logged-in user cannot view another user's lecture by guessing/changing the `:id` in the URL
- [ ] Unauthenticated requests to `/api/lectures/*` are rejected, not silently served

## 12. Open Technical Decisions (resolve before implementation)

1. Confirm download format: plain text / Markdown / PDF
2. Auth approach: roll-your-own (bcrypt + sessions) vs. auth provider (Firebase Auth / Clerk) — see §3a
3. Frontend routing library needed now that there are multiple pages (Home, Sign In, Upload, Processing, Notes, Library) — e.g., React Router