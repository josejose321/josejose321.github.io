# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a Valentine's Day interactive website hosted on GitHub Pages. The site presents a playful "Will you be my valentine?" question with animated GIFs, confetti effects, and interactive buttons that make it progressively harder to say "no."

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
- `isYes`: Boolean tracking if user clicked "YES" button
- `noCount`: Counter for how many times user clicked "NO"
- `gif`: Current displayed GIF (changes to sadder GIFs with each "NO")
- `btnLabel` and `noLabel`: Dynamic button text

**Key Functions:**
- `yesFunction()` at [index.js:16](index.js#L16) - Handles "YES" click: triggers confetti, shows celebration GIFs with AOS animations, displays SweetAlert with social media redirect options
- `noFunction()` at [index.js:101](index.js#L101) - Handles "NO" click: moves button away, increases YES button size, decreases NO button size, changes button text to be more persuasive, switches to sadder GIF
- `handleNoHover()` at [index.js:70](index.js#L70) - Repositions NO button to random location when interacted with

## Development

Since this is a static site, development is straightforward:

1. Open [index.html](index.html) directly in a browser to test locally
2. Edit HTML, CSS, or JS files and refresh browser to see changes
3. No build step required

## Deployment

This site is deployed via GitHub Pages:

1. Push changes to the `main` branch
2. GitHub Pages automatically serves the site at `https://josejose321.github.io/`
3. Changes appear live within 1-2 minutes

## Customization Notes

When modifying the interactive behavior:
- Button size scaling is controlled in `noFunction()` at [index.js:126-138](index.js#L126-L138)
- GIF progression is defined in the `sadGifs` array at [index.js:141-149](index.js#L141-L149)
- Persuasive "NO" button messages are in the `noMessages` array at [index.js:106-117](index.js#L106-L117)
- Confetti configuration is at [index.js:22-36](index.js#L22-L36)
- Social media redirect URLs are in the SweetAlert callback at [index.js:56-62](index.js#L56-L62)
