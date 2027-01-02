# Rubik Cube Solver

A 3D solver for 97 twisty puzzles that can read your cube from six photos and walks you through
the solution one turn at a time.

**Try it in your browser:** [rubik-cube-solver-two.vercel.app](https://rubik-cube-solver-two.vercel.app)
or the copy on GitHub Pages, built from this repository:
[hero-999-dev.github.io/rubik-cube-solver](https://hero-999-dev.github.io/rubik-cube-solver/)
(works offline in the page; for the chat with your own AI tool, download the desktop app below).

- **97 puzzles:** 2x2 to 21x21, mirror cube (2x2 to 7x7), Void, Super 3x3, Bicube, Gear Cube, Mixup Cube, Fused Cube, Big Block,
  Alcatraz, picture cube,
  Sudoku cube (read from photos of your own cube, whichever way its digits stand),
  Fisher, Fisher 4x4, Windmill, Ghost 3x3, Axis, Mastermorphix (3x3, 4x4, 5x5), Octahedron, Barrel, Pyramorphix, Dodecahedron 2x2,
  Pyraminx (Mini, plain, Duo, Master, Professor, 6x6, Mirror, Jing), Tetraminx, Skewb, Mirror Skewb, Master Skewb, Skewb Diamond, Skewb Ultimate, Dino (two
  colourings), Redi, Rex, Ivy, Fadi (Mosaic), Helicopter Cube, Curvy Copter, 1x2x3, 2x2x3, 2x2x4, Floppy, 2x3x3, 2x3x4,
  3x3x4, 3x4x4, 3x5x5, 4x4x5, FTO, Megaminx, Pyraminx
  Crystal, Gigaminx, Teraminx, Petaminx, Kilominx, Master Kilominx, Redi Dodecahedron,
  Pentultimate, Starminx I, Starminx II, Square-0, Square-1, Square-2, Super Square-1 and Rubik's Clock (both
  sides, pins and wheels; solved in at most 15 moves). The list opens with the WCA puzzles; Pyraminx, Skewb, Megaminx and Square-1 stand in their families too. Every puzzle has a small picture; type to search, or switch to large pictures with a family filter.
- **Cube from photos:** take one photo of each of the six faces. The app reads the stickers
  itself, as the puzzle named in the box in the chat (the one on screen until you pick another);
  if they look like a different puzzle, it offers that one. Plain cubes are read by colour, the mirror cube (3x3 and 2x2) and the Mirror Skewb by the size of their pieces.
  The Clock takes two photos, one of each side, with 12 at the top. More photos
  than the puzzle has faces are fine: photos of the same face are found and one is kept for each
  face (not for the mirror cubes, the Clock, the Square-1 and a few others, which need the exact number). The boxes 1x3x3, 2x2x3,
  2x3x3, 3x3x4, 3x4x4 and 3x5x5 are read the same way, one photo of each face, the top up on the side
  faces; when the photos fit more than one real puzzle, the app says so and shows them in turn. So are
  Void, Super 3x3, Pyraminx, Skewb, Skewb Diamond, Dino (6 colours), FTO, Megaminx, Gigaminx, Kilominx
  and Square-1. The Gear Cube, Mixup Cube, Square-2 and Petaminx are read too, once named in the box; a
  Petaminx needs large, close photos.
- **32 more puzzles from photos, once picked in the box:** Tetraminx, Mini, Master, Professor and
  6x6 Pyraminx, Pyraminx Duo, Jing Pyraminx, Master Skewb, Skewb Ultimate, Helicopter, Curvy Copter,
  Redi, Ivy, Rex, Fadi, the fused and the big-block cube, 1x2x3, 2x2x4, 2x3x4, 4x4x5, Pyraminx Crystal, Redi
  Dodecahedron, Dino (4 colours), Bicube, Alcatraz, Square-0, Master Kilominx, Teraminx (large, close
  photos), Pentultimate and Starminx I and II: one photo of each face, the top up on the side faces. The app never offers these for
  another puzzle.
- **11 shape cubes from photos:** Fisher 3x3 and 4x4, Windmill, Axis, Morphix 3x3, 4x4 and 5x5, Octahedron, Barrel,
  Pyramorphix and Dodecahedron. Take six photos, one straight on to each side that turns (not to a corner), in any
  order; reading takes 10 to 60 seconds. Pieces of the Morphix 5x5 look so much alike that its result is marked as a guess.
- **Ghost, Mirror 4x4 to 7x7, Mirror Pyraminx and Super Square-1 from photos:** one photo of each face, straight on, in any
  order (four for the Mirror Pyraminx, six for the others); reading takes up to a minute or two. On the big mirror cubes a centre's height
  hardly shows from the front, so their result is mostly marked as a guess.
- **4x4, 5x5 and Skewb from two photos:** one photo of each of two opposite corners shows every
  sticker, so nothing is guessed; both photos are needed.
- **2x2 and 3x3 from fewer photos:** one photo of each of two opposite corners shows all six
  faces. With less, even one angled photo, the app fills in the squares no photo shows with a cube
  that fits and marks them with `?` (and squares it read with doubt with `!`). That is a guess: the
  solution solves the cube on screen, and your own only if the guess is right. Add another photo,
  or paint the squares you know and let the rest be guessed again. Cubes in unusual colours
  (pastel, black for white) are read from two opposite corners or from most of the faces: colours
  that look alike are grouped, and the cube is shown in the colours of the photos. For very pale
  or muted colours the two opposite corners do best: they show every square. Colours that are
  too close to each other, such as shades of grey, still need six photos.
- **Picture cube (new, still rough):** a 3x3 with a picture on each face, read from six photos of
  the mixed cube and, if you have them, photos of the solved pictures. Each face is cut from your
  photo and shown on the cube; where a face is not found, drag its four corners yourself. Photos
  taken straight on work best, and a read can still come out wrong.
- **Solutions:** layer by layer the way a person learns it (the first choice on a 3x3), shortest
  way, part solves (cross, first layer, F2L) and patterns. Under every solution a button opens the
  lesson for that puzzle.
  Each step is played on the 3D cube, or you can follow it on the flat net.
- **Nets and colour fixes:** every puzzle can be shown unfolded (Pyraminx as a triangle, Megaminx as
  two flowers, Square-1 as its two layers and a side strip, the Clock as its two sides). Pick a colour and click a sticker on the
  net or on the 3D puzzle to fix a misread colour: the piece carrying that colour moves there, so the
  puzzle stays solvable. If the stickers can be in no state that turns can reach, a warning above the
  net says so (on a plain cube with the colours that do not add up).
- **A link for each solution:** *Çözümü paylaş* copies a link; whoever opens it sees the same puzzle with
  the same moves, ready at the first step. Everything is in the link itself, nothing is kept on a server.
  On the biggest puzzles (about 10x10 and up, Teraminx) the moves would make the link too long for some
  messaging apps: they are left out, and the page that opens the link solves the puzzle again and says
  whether the moves came out the same.
- **Works offline:** reading, building and solving all run in code on your computer, with nothing
  sent anywhere.
- **Optional AI chat (desktop only):** if an AI command-line tool is installed (Claude Code,
  Codex, Gemini CLI and others), the app finds it; once you choose it in Settings you can talk
  about the cube. Until then the app works without an AI.
  The tool can only read; it cannot write files or run commands.
  Chats are not kept: messages, photos and the tool's own record of the chat are deleted on
  *New*, when the app closes, and (after a crash) at the next start.
- **Speedcubing timer:** the *Timer* button beside the puzzle box gives a scramble for the chosen
  puzzle and a stackmat-style timer: hold Space (or a finger on a phone) until it turns green, let go
  to start, any key or a tap to stop. Optional WCA inspection; best, worst, mean, ao5, ao12 and ao100
  per puzzle. Times stay on your device only and can be changed to +2/DNF or deleted.
- **Learn:** a beginner lesson for every puzzle. For the 2x2 to 21x21 and the 3x3 shapes it solves a
  real cube with you: copy the scramble it gives (or take the cube in the solver), then follow each
  step of the method from that very state, with every part named and explained, move by move and
  back. The typical cases of each step can still be shown one by one.
- Turkish, English, Polish, French, Spanish, Portuguese, Italian and German; dark, warm light and white theme.

## Download

Get the files from [Releases](https://github.com/hero-999-dev/rubik-cube-solver/releases/latest):

| System | File |
| --- | --- |
| Windows 10/11 | `RubikCubeSolver-…-win-x64.exe` — portable, no install |
| macOS, Apple Silicon (M1 and later) | `…-mac-arm64.dmg` (or `.zip`) |
| macOS, Intel | `…-mac-x64.dmg` (or `.zip`) |
| Linux, any distribution | `…-linux-x86_64.AppImage` |
| Ubuntu, Debian, Mint | `…-linux-amd64.deb` |
| Arch, Manjaro | `…-linux-x64.pacman` |
| Fedora, openSUSE | `…-linux-x86_64.rpm` |

The builds are not signed:

- **Windows:** SmartScreen may warn: choose *More info → Run anyway*.
- **macOS:** right-click the app and choose *Open* the first time. If macOS says the app is
  damaged, run `xattr -cr "/Applications/Rubik Cube Solver.app"`.
- **AppImage:** run `chmod +x` on the file first.

**Updates:** the desktop app checks GitHub for a newer release when it starts and every few hours.
The portable Windows exe and the AppImage update themselves (download, check, swap, restart);
on macOS and with the deb/rpm/pacman packages the notice opens the release page.

## Browser version

The same app also runs in the browser, in offline mode only, because a web page cannot start AI
tools. Photos are read inside the browser and never uploaded.
`node tools/web.js` builds it into `web/`; `vercel.json` makes Vercel run that build, and
`.github/workflows/pages.yml` puts the same build on GitHub Pages at every push to `main`.
Every path in the build is relative, so it runs from any folder of any static host.
In a fork: choose *GitHub Actions* under *Settings > Pages*, then run the *Pages* workflow, and
the fork has its own copy of the site.

## From source

Node 24 or later:

```sh
npm install
npm start            # run the desktop app
npm test             # unit tests
npm run web          # browser build into web/
npm run dist:win     # or dist:mac / dist:linux: packages into dist/
```

Pushing a tag like `v0.7.0` builds every system on GitHub Actions and attaches the files to a
release (`.github/workflows/release.yml`).

Where things are:

| Folder | What it holds |
|---|---|
| `src/core` | The puzzles themselves, reading them from photos, and the lessons (`lessons/`); no window needed, covered by `test/` |
| `src/solver` | The solving methods |
| `src/renderer` | The window: `app.js` is the entry and loads one module per job (`stage.js` the puzzle on screen, `solve.js`, `chat.js`, `picker.js`, `settings.js`, the `photos-*.js` readers, …); `state.js` holds what they share |
| `src/web` | What the browser build puts in place of the desktop parts |
| `tools` | The browser build and the built-in self-test (`node tools/smoke.js`) |

## Credits

[three.js](https://threejs.org) (MIT) draws the cube.
[cubejs](https://github.com/ldez/cubejs) (MIT) supplies Kociemba's two-phase solver for the 3x3
and the mirror cube. Their licences are copied into `src/vendor` by `tools/vendor.js`.
[Sora](https://github.com/sora-xor/sora-font) (SIL Open Font License) is the typeface of the titles
and the share cards; its licence is in `src/renderer/fonts`.

## License

[MIT](LICENSE): free to use, change and share, as long as the copyright notice is kept.
