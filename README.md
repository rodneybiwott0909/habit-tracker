# Habit Tracker

Track daily habits with a 7-day check-in grid and streak counters. Vanilla JavaScript, no build step.

## Run
Open `index.html`. Tests: `npm test` (Node 18+).

## Highlights
- Streak logic lives in `streak.js`, a pure module with unit tests, separate from DOM code
- Streaks stay alive until the end of today, so you don't lose one before you've had a chance to tick it
- Handles month/year boundaries by doing date math on calendar days, not milliseconds (avoids DST bugs)
- Persists in localStorage with safe fallbacks; accessible labels on controls
