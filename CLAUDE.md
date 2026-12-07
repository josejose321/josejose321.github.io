# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is an interactive party invitation website (cloned from `josejose321.github.io`), repurposed to
invite "Maam Rona" to a party on **December 8, 2026**. Before the yes/no question, the page shows a
short message card admiring Maam Rona's beauty (a sweet crush confession), with a "Continue" button to the invitation question. The question itself
uses animated GIFs, confetti effects, and interactive buttons that make it progressively harder to
say "no."

## Tech Stack

- **Pure static site**: No build process required - just HTML, CSS, and vanilla JavaScript
- **Alpine.js 3.x**: Reactive state management for UI interactions
- **Bootstrap 5.3**: CSS framework for responsive layout
- **AOS (Animate On Scroll)**: Animation library for scroll-triggered effects
- **SweetAlert2**: Beautiful modal alerts
- **js-confetti**: Confetti animation effects

All dependencies are loaded via CDN - no package manager required.

## File Structure

- `index.html` - Main HTML file containing the entire page structure
- `index.js` - Alpine.js application logic for interactivity
- `index.css` - Custom styles and animations
- `assets/` - Contains GIF images (cute.gif, sad1-7.gif)
- `js/` - Local copies of Alpine.js and jQuery (not currently used)

## How It Works

The site uses Alpine.js with a single component defined by the `start()` function in [index.js](index.js):

**State Management:**
- `showAppreciation`: Boolean controlling whether the appreciation message (shown first) or the invitation question is displayed
- `isYes`: Boolean tracking if user clicked "YES" button
- `noCount`: Counter for how many times user clicked "NO"
- `gif`: Current displayed GIF (changes to sadder GIFs with each "NO")
- `btnLabel` and `noLabel`: Dynamic button text

**Key Functions:**
- `continueToInvitation()` - Hides the appreciation message and reveals the invitation question
- `yesFunction()` - Handles "YES" click: triggers confetti, shows celebration GIFs with AOS animations, displays SweetAlert pointing to the party details
- `noFunction()` - Handles "NO" click: moves button away, increases YES button size, decreases NO button size, changes button text to be more persuasive, switches to sadder GIF
- `handleNoHover()` - Repositions NO button to random location when interacted with

## Development

Since this is a static site, development is straightforward:

1. Open [index.html](index.html) directly in a browser to test locally
2. Edit HTML, CSS, or JS files and refresh browser to see changes
3. No build step required

## Customization Notes

- The appreciation message content lives in `index.html` inside `.appreciation-card` — edit the text there to personalize it further.
- The party location is currently a placeholder link (`.gmap-link` in `index.html`, marked with a `TODO` comment) — replace `href="#"` with the real Google Maps link once available.
- Button size scaling is controlled in `noFunction()` in [index.js](index.js)
- GIF progression is defined in the `sadGifs` array in [index.js](index.js)
- Persuasive "NO" button messages are in the `noMessages` array in [index.js](index.js)
- Confetti configuration is in `yesFunction()` in [index.js](index.js)
- Social media redirect URLs are in the SweetAlert callback in [index.js](index.js)
