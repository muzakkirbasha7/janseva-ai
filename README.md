# JanSeva AI 🇮🇳🎙️

**Speak in Hindi. Find out which government schemes you are eligible for.**

Crores of Indians are eligible for schemes like PM-KISAN, Ayushman Bharat and
scholarships, but never claim them — because forms are in English, reading is
hard, or they simply don't know the scheme exists.

JanSeva AI fixes that with voice. The app asks 8 simple questions in Hindi,
the user answers by speaking (or tapping big buttons), and the app instantly
shows every scheme they qualify for — with the benefit amount, documents
needed, and where to apply. The result is also read aloud in Hindi.

## Features

- 🎙️ **Hindi voice in, Hindi voice out** — no reading or English needed
- 👆 **Button fallback** — works even if the mic fails
- 📋 **10 major central schemes** with real eligibility rules
- 💰 Benefit amount, 📄 documents, and 📍 where to apply for each scheme
- 👀 **Demo mode** — one tap shows a sample result (great for presentations)
- 🔒 **No API key, no server, no sign-up** — runs fully in the browser
- 📱 Mobile-first, big text, big buttons — made for cheap phones

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | HTML, CSS, vanilla JavaScript (no framework) |
| Voice input | Web Speech API — `SpeechRecognition` (hi-IN) |
| Voice output | Web Speech API — `SpeechSynthesis` (hi-IN) |
| Eligibility | Rule-based engine in `js/schemes.js` |
| Hosting | GitHub Pages (static, free) |

## Project Structure

```
janseva-ai/
├── index.html        # Page structure (3 screens: start, questions, results)
├── css/
│   └── style.css     # All styling + animated background
├── js/
│   ├── schemes.js    # Scheme database + eligibility rules
│   ├── voice.js      # Hindi speech recognition + synthesis wrapper
│   └── app.js        # Question flow, voice matching, result rendering
├── README.md         # This file
├── EXPLAIN.md        # Hinglish explanation guide (for viva/presentation)
└── PITCH.md          # Pitch + demo script
```

## How to Run

Open `index.html` in Chrome. That's it — no install, no build step.

> Voice recognition works best in Chrome (Android/desktop). In other
> browsers the app automatically falls back to tap-to-answer buttons.

## How It Works

1. User taps **Shuru Karein**
2. App speaks each question in Hindi and shows big answer buttons
3. User speaks or taps; answers build a profile object
4. `findEligibleSchemes(profile)` runs every scheme's `check()` rule
5. Matching schemes are displayed and read aloud in Hindi

## Future Scope

- More schemes (state-level: Ladli Behna, Kanya Sumangala, etc.)
- More languages: Tamil, Telugu, Marathi, Bengali
- Direct apply links and form pre-filling
- WhatsApp bot version for users without smartphones browsers
- Offline support (PWA)

## Disclaimer

Eligibility shown is indicative, based on publicly known scheme criteria.
Final eligibility is confirmed only by the concerned government office /
official portal.
