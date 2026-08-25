

Lecturescribe prd · MD
Product Requirements Document (PRD)
LectureScribe
Version: 1.0 Status: Draft Author: Ernestina Last Updated: August 2026

1. Overview
LectureScribe is a web application that converts pre-recorded lecture audio into structured, study-ready notes. A student uploads an audio file of a lecture; the system transcribes the audio, condenses the transcript into headed, bulleted notes with a suggested title, and lets the student view, copy, or download the result.

2. Problem Statement
Students routinely record lectures but rarely revisit the raw audio — re-listening to 50+ minutes to extract useful material is impractical. Existing note-taking tools either focus on live/virtual-meeting capture (Otter.ai, Tactiq) or bundle note generation into large multi-source study platforms (NotebookLM, Goodnotes AI) that are heavier than a student needs for a single task: "I have a recording, give me notes." LectureScribe targets this narrow, well-defined gap: pre-recorded audio in, structured notes out, nothing else.

There is also a pedagogical rationale, not just a convenience one: research on lecture transcription (Mueller & Oppenheimer, 2014) found that students who summarized retained more than students who transcribed verbatim. Condensed, structured notes are therefore the intended output — not a raw transcript.

3. Goals
Let a student go from "I have a lecture recording" to "I have usable notes" with minimal friction
Keep the scope tight enough to build and ship end-to-end without unbounded feature creep
Produce notes in a format a student can immediately use (copy into their own notes app, or download)
4. Non-Goals (Out of Scope)
Live / real-time transcription (recording in progress, joining virtual meetings)
Multi-speaker diarization or speaker labeling
Flashcards, quizzes, spaced repetition, or other study-system features
Multi-file / multi-lecture aggregation in a single upload session
Paid tiers / subscription plans (any "Premium" labeling in design mockups is placeholder only)
Audio longer than the defined cap (see 6.1)
5. Target User
A student who has a pre-recorded lecture (own recording or provided by the institution) and wants a quick, structured summary without manually re-listening or transcribing it themselves.

6. User Stories & Acceptance Criteria
6.0 Account & Access
As a student, I want to sign in to LectureScribe, so my lectures and notes are saved to my own account and not lost between sessions.

Acceptance criteria:

A student can create an account and sign in (email/password at minimum; social sign-in optional/stretch)
Uploaded lectures and their generated notes are associated with the signed-in user
A signed-in student can see a list of their past lectures (title, date, status) and reopen any of them to view transcript/notes again
Signed-out visitors can view the landing/home page but must sign in before uploading
Passwords (if used) are hashed, never stored in plain text; session/auth tokens are handled securely (e.g., HTTP-only cookies or short-lived JWTs)
6.1 Upload & Status
As a student, I want to upload a pre-recorded lecture audio file and see live processing status, so I know it's working.

Acceptance criteria:

Accepted formats: mp3, wav, m4a
Duration cap: ~10 minutes (for demo/MVP scope)
Files exceeding the cap or in an unsupported format are rejected at upload with a clear message — not silently truncated or accepted then failed later
After a valid upload, the UI shows a status that updates through defined stages (e.g., queued → transcribing → structuring → done) without requiring a manual page refresh
Upload of a corrupted or non-audio file (e.g., renamed .mp3 that isn't real audio) is caught and reported, not passed downstream to fail opaquely
6.2 Transcription & Note Structuring
As a student, I want the audio transcribed and then condensed into structured, headed/bulleted notes with a suggested title — with both transcript and notes viewable — so I get a short, usable summary instead of a wall of text.

Acceptance criteria:

Full transcript is generated and stored, viewable on demand
Structured notes are generated from the transcript, containing at minimum:
A suggested title
One or more headed sections
Bullet points under each section
Both transcript and notes remain viewable after the job completes (not ephemeral / lost on navigation)
If transcription succeeds but structuring fails (or vice versa), the user is told specifically which stage failed
6.3 Output & Reliability
As a student, I want to copy/download my notes, get clear error messages on failure, and use it on a deployed mobile-friendly link, so the tool is reliable and portable.

Acceptance criteria:

Notes can be copied to clipboard in one action
Notes can be downloaded as a file (format TBD — see TRD)
Each failure mode (upload rejected, transcription failed, structuring failed, network/timeout error) has a distinct, human-readable message — no generic "something went wrong" as the only failure state
Application is usable on a deployed link (not localhost-only) and is responsive on mobile screen widths
7. Success Criteria
A student can create an account, sign in, and complete the full flow (upload → view status → view transcript & notes → copy/download) without developer intervention
A returning student can sign back in and see their past lectures still available
All user stories' acceptance criteria pass on the deployed version, tested on both desktop and mobile browsers
The system handles at least one real (non-clean-studio) lecture recording with acceptable output quality
8. Known Limitations (to document, not solve, in v1)
STT accuracy is not perfect (~90% word accuracy is typical industry-wide for automated transcription) — notes should be treated as a study aid, not a verbatim record
10-minute cap means long lectures must be pre-trimmed by the user or split into multiple uploads (not handled automatically in v1)
No multi-speaker handling — Q&A segments or discussion-heavy lectures may transcribe less cleanly
9. Open Questions
Final download format: plain text, Markdown, or PDF?
Any institutional/consent constraints on recording and processing lecture audio to consider in the write-up?
Password-based auth, or an auth provider (e.g., Firebase Auth, Auth0, Clerk) to avoid building password handling from scratch?
See the companion Technical Requirements Document (TRD) for architecture, stack, and implementation detail.


