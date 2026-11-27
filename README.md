# SwarVidya — Voice-First Learning Companion for Indian School Students

Learn by speaking. Understand in your language.

SwarVidya helps school students learn by speaking instead of typing.
A student asks a doubt or answers a quiz by voice in Telugu, Hindi or
simple English, and the app replies with a clear spoken explanation,
a short practice question, and progress feedback for teachers.

Built for the Scaler x Wispr Flow "India Runs on Voice" hackathon,
Round 2: one core voice flow, working end to end.

## Who it is for

- School students aged 10–16 (Classes 6–10), especially in government
  schools in Andhra Pradesh and Telangana
- Students who read English slowly but speak Telugu/Hindi fluently
- Teachers who want to see which topics the class is stuck on

## The core flow

1. Student opens the app and picks class and subject
2. Student taps the mic and asks a doubt by voice
3. The app shows the transcript and answers in simple words
4. The app speaks the answer aloud
5. The app asks one practice question; the student answers by voice
6. The app gives feedback, and the teacher view shows weak topics

Every voice step has a text fallback, so the flow works even when the
microphone or speech recognition is unavailable.

Demo topics included: photosynthesis, fractions, the water cycle,
nouns and verbs, and the Indian freedom movement.

## Run it

With Docker Compose:

```bash
docker compose up --build
```

Then open http://localhost:8000/

Or open `index.html` in a browser directly.

No secret keys or API tokens are needed. The app starts as it is.
Speech features need a browser with Web Speech API support
(Chrome recommended) and microphone permission. Answers are spoken
with the browser's text-to-speech in English, Telugu or Hindi.

## Tech

- HTML, CSS, JavaScript (no framework, no dependencies)
- Web Speech API for speech recognition and speech playback
- Sample lesson content for Maths, Science, English and Social
- Browser localStorage for practice progress and the teacher view

## Screenshots

<!-- Add 2–3 phone screenshots: asking by voice, the spoken answer,
     and the teacher progress view. -->

## Links

- Live demo: https://hari564-tech.github.io/swarvidya/
- Demo video (under 3 minutes): <!-- add YouTube link -->

## Author

HARI — RV Institute of Technology, Chebrolu
