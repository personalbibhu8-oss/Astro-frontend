# Astra — AI Astrology Frontend

React + Vite + Tailwind frontend for the astro-app backend.

## Setup

```bash
npm install
npm run dev
```

Opens at `http://localhost:5173`. Make sure your Spring Boot backend is running on `http://localhost:8080` (see `src/api/client.js` if you need to change the URL).

## Pages

- `/` — Sign in / Create account (toggle on one page)
- `/onboarding` — 3-step birth chart wizard: Date of Birth → Birth Time → Birth Place
- `/dashboard` — Today's horoscope, category tabs (General/Career/Love/Health), and reading history

## Design

Celestial theme: deep indigo background, warm gold accent, Fraunces (display) + Inter (body) type pairing. The onboarding wizard uses a moon-phase progress indicator (crescent → half → full) instead of generic numbered steps.

## Structure

```
src/
  api/client.js         — Axios instance + JWT interceptor
  context/AuthContext.jsx — token/session state
  components/
    StarField.jsx        — background texture
    MoonProgress.jsx      — 3-step wizard progress indicator
  pages/
    AuthPage.jsx
    OnboardingFlow.jsx
    Dashboard.jsx
```
