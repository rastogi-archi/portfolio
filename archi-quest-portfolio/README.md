# Archi Quest — portfolio RPG

This is an update for the existing React/Tailwind portfolio, not a standalone project. The uploaded ZIP contained components only. Keep your existing package.json, entry point, Tailwind/global CSS, data/resume file, public images and PDF, and EmailJS configuration.

1. Back up your existing source files.
2. Merge the included `components/` folder into the existing source components folder (typically `src/components/`).
3. Replace `src/App.jsx` with the included `App.jsx`, or render `<GamePortfolio />` within your existing app if it has other providers. Keep exactly one react-hot-toast Toaster. Remove the old separately rendered Navbar, sections, Footer and Whatsapp from App to avoid duplicates.
4. Run your usual `npm install` and `npm run dev` (if using Vite). No new npm dependency is required beyond those already used in your components.

Controls: select any level in the map, use left/right arrow keys when not editing or interacting with a control, or use Previous/Complete quest. Completing a chapter grants 100 XP once, up to 800 XP. Progress is stored locally; Reset progress clears it. Classic view provides the original sections in one scrollable page. All content is accessible without completing quests. Existing project links, resume download and contact integration are preserved.

The original 11 components are included unchanged. GamePortfolio.jsx and game.css add the game layer. App.jsx is an example replacement because your original App was not included. A full application build and EmailJS test cannot be performed without the rest of your project.
