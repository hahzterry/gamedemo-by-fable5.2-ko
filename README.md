# BRAYLAND
An English-language browser RPG featuring eight original Black American fantasy heroines. Adapted from gamedemo-by-fable5.2-ko; upstream MIT license retained. Original internal character IDs remain for save and combat compatibility.

## Run locally
Use Node.js 22.12+ (or a compatible newer LTS).
```sh
npm ci
npm run dev
```
Open the Vite URL. For production: `npm run build`, then `npm run preview`. Vercel configuration is included. No backend is required. WebGL2 is required.

## Controls
Touch: left joystick, drag empty world to look, pinch to zoom, attack (hold for heavy), jump (again to glide), dash (hold to sprint), skill, ultimate, use, heal, lock, drop. Tap hero portraits to swap or open Heroes. Landscape recommended. Desktop: WASD, mouse, Space, Shift, E/Q, F, Z, X, Tab, M/C, Esc, 1–8.

## Roster
Amari (fire), Kaiya (light), Nyla (water), Nyx (shadow), Saniyah (frost), Zuri (wind), Nova (astral), Jazlyn (lightning). Procedural skin palettes, textured hair geometry and vector portraits replace the original player appearances. Original combat kits, map, quests and local saves are retained.

## Validation status
Source changes only. Dependency installation was blocked in the editing environment; production build, Playwright and physical-device testing have not been completed. The supplied upstream package versions are retained. Run `npm ci`, `npm run typecheck`, `npm run build`, and `npx playwright install chromium && npm test` before deployment. Mobile graphics default to Performance (roughly 30 FPS cap, lower grass and shadow settings). Actual performance depends on hardware. No PWA/offline installation is included. Developer comments may remain in Chinese; player-facing Korean strings were replaced. Original fantasy costumes and some world technology motifs remain.
