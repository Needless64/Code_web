# Plan: Code Club MLRIT — "CC-OS" rebuild

## Problem with the old site
The old page copied the surface of the references (CRT boot, neon green WebGL grid, ASCII art
gallery, generic card grids). It had no idea of its own, so it read as machine-made. It also
had a leftover shell artifact (`EOF` / `echo "written"`) that broke the JavaScript.

## Concept
**CC-OS: the Code Club lab machine.**

The club is a student-run engineering lab. The site behaves like the club's own operating
system: it boots, shows a desktop with live windows, lets you pick a build track, keeps a
mission log, shows the council badges, a field log, a real shell, and a contact "form".
The visitor is not scrolling a brochure. They are using the lab's machine.

Theme: **phosphor green `#66ff00` + ink + paper** (not neon-on-black everywhere).
- Dark ("lights off") is default: phosphor green on lab black.
- "Lights on" flips the same page to ink on warm paper. Same tokens, no second layout.
- Fonts stay local: Syne (display), Space Grotesk (body), JetBrains Mono (labels, system text).

## Feature map: reference -> meaning -> implementation

| # | Feature | From | Why it belongs in Code Club | How it is built |
|---|---|---|---|---|
| 1 | Intro: 3D sandbox room -> click the terminal -> Abyme zoom tunnel -> Code Club logo rushes out of the tunnel -> the site | Elannvision explore sandbox + Meter desktop + Abyme fall + dust hologram | The first screen is the lab room you can walk around. Find the terminal and click ENTER THE LAB: the room fades into a zoom through the lab's nights as the club mark rushes at you, then the site opens. | Fixed overlay `#intro` (same `#boot` node). Phase 1: hand-written WebGL first-person room (single VBO of boxes and quads, per-pixel lighting from 5 point lights - screen, two ceiling lamps, rack LEDs, idle monitor - plus specular, an emissive pulse and distance haze). The scene renders to a framebuffer; bloom (bright pass + 2x separable blur) and a film finish (tone curve, vignette, grain, scanlines) composite it to the screen, with a direct pass if no framebuffer is available. All textures are drawn in code on a 512x512 atlas canvas (floor tiles, wall panels with rivets, wood, rack vents, rug, three posters); the hero monitor is a live canvas retyped every ~110ms with terminal code and a blinking cursor. Props: hero desk with keyboard keys, mouse, mug, papers, cables, tower LEDs and chair; three server racks with LEDs; shelf with books; right desk with idle monitor; crates; plants; door with an exit lamp. Realism pass: rounded props (tapered cylinders, soft ellipsoid cushions, curved leaf blades, rod cables, handle and edge bevels), soft dark contact-shadow decals on the floor, analytic corner/floor ambient occlusion, procedural surface grunge, roughness-driven specular with fresnel sheen, warm key lamps and cool fill light. Drag to look; WASD/arrows or the on-screen pad to walk; simple circle colliders for furniture. The system terminal sits across the room; glowing floor arrows point to the terminal, and a projected ENTER THE LAB marker button sits on it. The HUD says APPROACH THE MONITOR TO ENTER THE CLUB, with a distance readout. Near the monitor it changes to CLICK ON THE MONITOR TO ENTER THE CLUB. After 5.2s idle the camera walks itself to the terminal and faces it, then waits for the click. Clicking the marker or the monitor on screen fades the room out and fades the tunnel in. No WebGL: the tunnel starts straight away. Phase 2: a WebGL tunnel (`createDeepField`, travel 18, centred) zooms for 1.35s; then the 2D canvas draws tunnel rings and speed streaks flying outward while the dot-matrix club mark grows from tiny (scale 0.045 -> 1, ease-in, strobing/flashing) to fill the screen, one arrival flash, and the overlay fades to the hero. Skips after the first visit per session, skips under reduced motion, Esc or SKIP skips. |
| 2 | Dot-matrix LED board (handheld device display) | Verdiqt | Every lab has a status board. A dot-matrix sign is the club's voice: short status messages, not decoration. | One canvas LED engine with a 5x7 pixel font. Hero board rotates messages (`CODE CLUB // MLRIT`, `WHERE CURIOSITY COMPILES`, `OPEN LAB // WED 5:30 PM`, `KERNEL RUSH // MAR 2027`, `CC-LAB-01 // HYDERABAD`). Same engine drives the track-select display. |
| 3 | Retro desktop: top menu bar with File / View / Theme, window frames with title bars, bottom dock with icons | Meter | A student club actually runs like a shared machine: notices, next launch, invitation, programs. The dock is the real navigation. | Fixed menu bar (working dropdowns: jump links, copy email, lights toggle, replay boot). Hero is a desktop: big HOME window + rail of STATUS, NOTICE BOARD and INVITATION windows. Fixed bottom dock = section nav + back-to-top. |
| 4 | Curved ribbon marquee | Verdiqt | The club's lanes and stacks running past like a workshop banner. | Full-width tilted green band with the club's stack list, duplicated for a seamless CSS loop. |
| 5 | "I CALL IT" selection flow: category rail, 3D handheld display, lock screen, signature, share | Verdiqt | Picking a domain is a commitment, not a click. The flow asks you to call it, lock it, sign it, pass it on. | Full-screen "device" dialog. Steps: PICK (track rail, LED shows track code) -> LOCK IT IN? -> SIGNED card (serial, date, scribble, barcode) -> SHARE (copy text / native share). |
| 6 | "Worlds" counters and next-launch focus | Abyme | Events are the club's missions. The next one gets a launch board. | Green NEXT LAUNCH band with live countdown to KERNEL RUSH, then the mission log. |
| 7 | Gold form box with "SUMMON" header | Tailord | An open call to the club: write to us. | Contact window uses a bordered "SUMMON" header. Form builds a `mailto:` message (no fake backend). |
| 8 | Constellation particles | Tailord | The lab's people are its network. | Council badges use deterministic pixel identicons (real photos can replace them through the data file). |
| 9 | Editorial section heads with index numbers | Verdiqt / Tailord restraint | Makes the long page read like a lab manual: sections numbered, each with one job. | `01 // DOMAINS` ... `06 // CONTACT`, hairline rules, big Syne titles, short descriptions. |
| 10 | Build spiral: endless 3D helix of capture tiles around one central spine; scroll or drag in any direction (with inertia); every tile is a button | "Action spiral" + "Infinite gallery" + "3D objects that are clickable" | The field log is not a grid of cards. Every build hangs off one spine — the lab's main thread — and you move around it freely. | `#spiral` section (pinned stage, 250vh). Tiles sit on a helix around a glowing spine with node marks that line up with the tile pitch. Scroll falls through ~6 tiles; drag up/down falls, drag left/right turns the helix, both with inertia; arrows step and turn. Tiles wrap endlessly (3 copies). Only visible tiles are focusable; Tab or click picks a capture and the caption card reads it out. Reduced motion: no inertia, scroll still moves it. |
| 13 | Zero gravity: hero status windows float in place and drift with the pointer | "Zero gravity" | The lab desktop is alive: the status windows hover around the home window instead of sitting still. | `.desk__rail .win` has a slow float animation (CSS `translate`, staggered) plus pointer parallax through two CSS variables set by JS (`--par-x`, `--par-y`). Reduced motion: none. |
| 14 | Dust hologram: council identicon badges are made of dust; passing the cursor through blows them apart, then they collect back | "Dust hologram" + Tailord constellation idea | The council is a hologram of its people: each pixel identicon is dust that scatters when you pass through and settles back. Click or tap bursts it. | Each badge is a 76px canvas of ~200 square dots on a spring (stiffness 70, damping 7.5). Pointer within 20px pushes dots out; pointerdown sends a stronger radial burst; dots return home. SVG identicon stays as the no-canvas fallback. Idle draws cost nothing; the loop runs only while a badge is hot or moving. Reduced motion: static. |
| 11 | Full-screen WebGL "endless fall": sticky stage, rings, lamp orbs, dust streaks, hand-held sway, pass-through flash; the card names the ring's event; a fall map (world rail) jumps to any ring; Enter or the card opens that night in the mission log | Abyme (fall) + "3D objects that are clickable" idea | The club's memory is a stream of nights. Each ring is one event you can read and open, not a number going by. | `#field` section: 300vh tall, the stage pins to the viewport, so scrolling the section is a continuous fall of ~15 rings. One WebGL quad and one fragment shader: log-polar rings with gate ticks, gold/green lamps, dust motes that streak outward as a speed cue, roll/sway, tunnel mouth, a flash wave when a ring passes. Drag has inertia (a flick keeps falling). 28-tick fall map = direct jump to any ring; arrow keys step one ring; Enter or the card link opens the event row and flashes it. Theme swap: light on dark, dark ink on paper. Reduced motion: static frame, no drift, no inertia. No WebGL: CSS ring backdrop, labels and fall map still work. |
| 12 | WebGL 3D handheld device: body, live dot-matrix screen, pad, buttons, speaker; tilts with pointer, drag to turn | Verdiqt | The lab deck is the club's own machine. Picking a track means holding it and reading its screen. | Inside the track-select dialog: hand-built rounded-slab geometry (no libraries), painted back to front, lit in the fragment shader, screen is the LED board drawn as a live texture. The screen message changes per step (track code, lock question, serial, pass-it-on). Falls back to the flat LED strip when WebGL is absent. |

## Page order
1. Intro overlay: fall through past nights -> CC logo pops (then turns to dust) -> the site
2. Menu bar + Hero desktop (HOME, STATUS LED, NOTICE BOARD, INVITATION)
3. Stack ribbon
4. README: who we are, 3 principles, live readout (450+ / 28+ / 60+ / 04)
5. 01 Domains -> track-select flow
6. 02 Mission log -> next launch + countdown, filter tabs, ticket rows
7. 03 The council -> ID badges + open seat
8. 04 Field log -> the build spiral (endless 3D helix, drag any way)
9. 05 Terminal -> working shell
10. 06 Contact -> SUMMON form + info + socials
11. Footer + fixed dock

## Interaction and accessibility rules
- Deep field: what you drag stays under your finger, a flick keeps gliding (inertia), the fall map shows where you are in the 28 worlds, and the card shows what Enter will open (feedforward).
- Reduced motion: no boot animation, no scrolling LED, no marquee motion, no reveal transitions, deep field holds still (no drift, sway or inertia).
- Keyboard: menu buttons open/close with Escape, flow dialog traps focus and closes on Escape/backdrop, cards are real buttons.
- Theme + SFX + boot state are the only stored values (localStorage / sessionStorage, guarded).
- WebGL is hand-written in `site/codeclub.js` (no libraries, no network requests). Both scenes fall back to static or 2D content when WebGL is missing, and hold still under reduced motion.
- No external requests, no backend. All data lives in one labelled object at the top of `site/codeclub.js`.

## Data contract (placeholder now, real data later)
Edit the `DATA` object in `site/codeclub.js`. Sections: `club`, `notices`, `domains`, `events`,
`team`, `captures`, `stacks`, `stats`, `terminalIntro`. Every value shown on the page comes
from this object. Money/mail text, names, dates and event codes are believable placeholders.

## Files
- `PLAN.md` — this document.
- `site/index.html` — static structure (boot, bar, sections, dock, flow dialog).
- `site/codeclub.css` — tokens, two themes, components, responsive rules.
- `site/codeclub.js` — data, renderers, LED engine, boot, flow, terminal, countdown, theme.
- `server.mjs` — unchanged (Node server + old-route redirects + SPA fallback).
