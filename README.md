# Tutor_AI
Private first prototype. Drawing, image upload, scripted lessons, local session save/reopen, PNG export and device speech playback work without credentials.

## Live services
Set GEMINI_API_KEY and GROQ_API_KEY as server-side Sites secrets and redeploy. No keys belong in browser code. Tutor uses Gemini 3.5 Flash-Lite; transcription uses Groq Whisper Large V3 Turbo. Voice recording is capped at 60 seconds per clip. Typed answers are sent with up to eight conversation messages, the whiteboard image and optional uploaded problem. Drawing API output is not implemented: guided example steps update the board; live AI returns chat text only.

## Billing
Displayed product pricing: 7-day card-required trial then $15/month; annual $150 upfront through Plans. No payment collection, subscription activation or trial timer is implemented. Connect a payment processor with hosted checkout, verified webhooks and durable subscription records before launch. No API pricing is guaranteed by this app.

## Before public launch
Add durable per-user storage, subscription authorization on paid endpoints, usage metering and rate limits, actual checkout and cancellation portal, required notices, appropriate privacy terms, abuse prevention and load/accuracy testing. Current private identity gate is not a paid entitlement check. Local saved sessions are limited to the browser and device. Speech-to-text needs a user review/send action and local speech varies by device. No profitability or 1,000-user capacity claim is verified.

## Voice-first redesign
Full-screen whiteboard with a floating speak/type dock; no chat panel. Responses are spoken by default with sentence-level subtitles. Live Gemini replies return speech text and short whiteboard lines. Local speech requires browser support and may need replay after an autoplay block. Microphone input uses speech-then-silence detection (1.5 seconds) or a manual stop; a 60-second cap prevents accidental recording. Scripted voice demo is clearly marked. Live services still require keys. Billing remains inactive.

## Tutor-led lesson redesign
Setup now mirrors the supplied reference: Topic/Exam Prep/Homework, topic text or PDF/image/text upload, Start. The student has NO drawing tools or editable whiteboard. A tutor-owned board receives timed teaching beats: write a step, speak its explanation with subtitles, continue automatically on speech completion. Intro invites interruptions, slowing down, and skipping questions. Pausing, keyboard interruption, push-to-talk interruption, resume and replay cancel ongoing speech and pending lesson requests. Voice input currently uses a tap to start and tap to send (not hands-free barge-in). Sample contains questions 1 and 4 and is explicitly scripted; arbitrary material requires Gemini credentials. PDF/image/text under 4MB is sent inline to Gemini. Production must add file scanning, quotas and billing before public launch. Speech failures pause with replay/continue controls. Browser speech quality remains device-dependent.

## Account and launch requirements
- `/account` uses the platform's secure ChatGPT identity for sign-in/sign-up and sign-out. It is not a separate email/password system.
- Tutor_AI uses an evergreen, sage, and ivory theme. Study mode descriptions are visible; live tutor prompts distinguish conceptual instruction, exam review/practice, and supplied homework.
- Trial policy: exactly one 7-day card-required trial per stable account ID. Signing in is not trial activation.
- Billing remains disabled. Before enabling it, implement a durable unique account trial ledger, atomic checkout reservation and idempotency, a stable Stripe customer per account, verified subscription webhooks, and server-side access enforcement on BOTH tutoring and transcription. Cancellation must never clear trial history. Do not enforce eligibility with cookies or localStorage; do not use a reusable public trial payment link. Test duplicate requests and cancellation/rejoining in Stripe test mode.
- Monthly is $15; annual is $150 upfront. Trial checkout defaults to monthly. Returning accounts must receive checkout without another trial.

Gemini connection updated after Google rejected the previous model for new accounts. Recheck pricing before enabling paid API billing. GROQ_API_KEY is still needed for microphone transcription.

## Natural tutor voice
- Speech output uses server-side Gemini 3.1 Flash TTS Preview with the Sulafat preset and a warm, conversational tutor delivery. It uses the existing GEMINI_API_KEY; speech generation has its own API quotas/costs.
- The browser's built-in speech synthesis is no longer used. A failed generation pauses with a clear error rather than silently reverting to a robotic voice.
- Preview voice on the setup page. Web Audio unlocks on user interaction; stop, interruption and navigation abort pending voice fetches and stop playback. A small memory-only clip cache avoids regenerating replays.
- Captions advance approximately by audio duration; the API does not supply word timestamps. They are not forced-aligned word-level captions.
- Speech endpoint requires signed-in identity and limits text to 1600 characters. Microphone recognition remains a separate Groq integration.

The speaker control mutes/unmutes tutor output immediately, including future clips, without pausing the lesson or captions. Replay has its own circular-arrow control. Microphone input currently requires a server-side GROQ_API_KEY; tap the microphone, allow access, speak, then tap Stop to submit. Recording ends automatically after 60 seconds.

Voice latency: requests start while the current board step writes, with one step prepared ahead during playback. Pending identical text requests are deduplicated, up to 12 decoded clips are retained in memory, and interruption aborts pending generation. This reduces serial waiting but is not audio streaming; first-request provider latency remains. Sulafat uses a warm conversational female delivery prompt.

Whiteboard fractions use frac{numerator}{denominator} tokens in generated write text, rendered as stacked fractions with a horizontal bar. Spoken text stays plain English. Complete fraction tokens appear together during writing. Microphone startup distinguishes blocked embedded permissions, denied access, missing devices, unsupported recording and busy/unreadable devices; failures include a direct-site link and release any opened audio tracks.

Starting a lesson requires a signed-in account, including samples. The account name comes from authenticated server identity (email username fallback if no full name is supplied), never a student-editable name field. Setup stays visible with cancellable progress until the introduction and current lesson audio are prepared (two requests at a time). Newly requested follow-up lessons retain incremental voice preparation. Trial display is seven days; actual subscription/trial activation remains unimplemented.

My Lessons: signed-in users can explicitly save a generated question’s full board and spoken explanations to D1, reopen it across sessions/devices, replay it, and permanently delete it after confirmation. All database reads/deletes are scoped to the authenticated account. Original uploaded files and generated audio are not stored; audio regenerates on replay. Home redirects anonymous users to /account, and sign-in returns to the personalized welcome screen. Trial remains seven days; billing is not activated.
