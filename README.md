# 감또리네 (Gamttori) — Literary Therapy App for Older Adults

**A mobile app that supports the emotional well-being of older adults in Korea through poetry reading, guided self-reflection, and a companion character.**

Older adults in Korea face both emotional isolation and the lowest digital literacy of any group surveyed by the Ministry of Science and ICT (2024). Literary therapy is known to help with mood and self-esteem in later life, but it is usually offered offline. 감또리네 brings its structure — *poem → putting feelings into words → narrative self-expression* — into a mobile app designed around older users' cognitive and sensory needs.

> Korea University Creative Research Project (CRP), 2025 · Team 감또리네 (6 members) · industry advisor from EY Consulting
> **My role:** proposed the 감또리 character concept that became the app's core, and built the **entire frontend** (React Native / Expo) — screen flow, login, poem reading with TTS/STT, story video playback, and the records calendar.

**Live web version:** https://gamttori-front2.vercel.app

📄 [Final report (Korean, 32 pp.)](docs/final-report.pdf) · 🖼 [Poster (PDF)](docs/poster.pdf)

<!-- TODO: add 3–4 screenshots (home, poem + question, 감또리 story, records calendar) -->

---

## How it works

```
Home ──► "How are you feeling today?" ──► mood input
  │
  └────► "Shall we read a poem?" ──► poem of the day (TTS read-aloud)
                                        └─► reflective question ──► answer by voice (STT) or text
                                                                        │
Every 3 days: a new 감또리 story video unlocks ◄────────────────────────┘
Records: 30-day calendar of past answers + mood summary shown as emoji
```

- **30-day journey in 10 thematic blocks** — present self, memories, relationships, achievement, values, gratitude, future, nature, turning points, my own story. Questions and poems for each block were selected by the Korean-literature team with reference to literary-therapy research and psychological scales (GDS, RSES).
- **감또리 storytelling** — 감또리, a persimmon-tree spirit, grows from seed to tree across four seasons over the 30 days. A short story video unlocks every three days as a reward that encourages return visits.
- **Accessibility for older users** — large text and buttons, one action per screen, high contrast, a single linear flow, and voice input/output so that typing is never required.

## Poster

<a href="docs/poster.pdf"><img src="docs/poster-preview.jpg" width="600" alt="감또리네 CRP poster"></a>

## Tech stack

| Layer | Stack |
|---|---|
| Frontend (this repo) | React Native · Expo (Expo Router) · TypeScript · Zustand · TanStack Query · expo-speech (TTS) · Web Speech API (STT) · react-native-chart-kit |
| Backend (teammate) | Node.js · Express · Supabase (auth, DB, storage) · deployed on Vercel |

## Run

```bash
npm install
cp .env.example .env    # set EXPO_PUBLIC_API_BASE_URL and EXPO_PUBLIC_TTS_API_KEY
npx expo start          # press w for web, a for Android
```

## User testing & lessons

A first usability test with two Korean-literature students found the story flow emotionally engaging and the transition into mood input natural. They also asked for larger text and buttons, stronger contrast, and faster screen and poem loading. The main limitations — no testing with older adults yet, and poems assigned per day instead of recommended per user — are the next steps: a second test with older users and an emotion-aware poem recommender.

## Team

Korean Language & Literature: 김세린 (team lead, development), 김민솔, 조민경, 최혜진 · Health Policy & Management: 공수진 · German Language & Literature / Computer Science: 은주연 (frontend)
