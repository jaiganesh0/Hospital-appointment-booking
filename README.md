# CareSlot - Hospital Appointment Booking

## Features
- Responsive landing header and card layout using Flexbox and Grid
- Real-time search, category, status and bookmark filters with no runtime libraries
- Weather cards from the Open-Meteo API with loading skeletons, timeout and error message
- Toasts, transitions and reduced-motion support
- Filters, bookmarks, form draft and new entries kept in localStorage
- ARIA labels, arrow-key tabs, visible focus, mobile-first breakpoints and touch feedback
- Vite setup with @ imports and an optimised build; settings read from .env

## Run
- npm install && npm start
- npm test (also runs on every push through GitHub Actions)
- npm run bench (writes BENCHMARK.md)

## Design notes
- Data rules live in logic.js so they can be tested without a browser
- Only 12 cards are drawn per page, so large data sets do not flood the DOM
- Text is added with textContent, never innerHTML

## Security
- No secrets or API keys; values in VITE_ variables are public
- Content Security Policy limits scripts and network hosts
- Input length and characters are checked; broken stored data is ignored
- CI token has read-only permission

## Trade-offs, limits and next steps
- Records are generated sample data, not from a server
- Everything is filtered in memory: simple, but memory grows with record count
- localStorage is per browser and editable by the user; no login or access control
- Next: backend with database and authentication, server-side paging, offline caching

Timings: see BENCHMARK.md
