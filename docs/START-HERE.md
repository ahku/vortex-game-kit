# Start here: play Vortex Studio stories in your game

For a game (or the AI working on it) that wants to show stories written in Vortex Studio. Start at level 0, which needs
no gameplay at all, and go up only as far as your game needs.

| Level | You get                                                         | Game work                                    | Studio work                              |
| ----- | --------------------------------------------------------------- | -------------------------------------------- | ---------------------------------------- |
| 0     | A story plays on its own screen                                 | A page, the player, the engine               | A published story                        |
| 1     | The story hands over to your gameplay and continues with result | One handler for the story's game events      | Event steps in the story                 |
| 2     | The story talks over your running game                          | Tell the player who has the screen           | Stories that pick "overlay" presentation |
| 3     | It feels like part of your game                                 | Shared audio, language, controls, styling    | Nothing                                  |
| 4     | The editor knows your game's events                             | A declaration, conformance tests             | An entry for your game in the editor     |

## If you are an AI agent guiding a person

The person you are helping may not know how any of this works, and you do not have the Studio's or any other game's source.
This file, the standard and the package are everything. So:

1. **Ask first, in plain words, before you write code.** You need: (a) the **Studio's address**, (b) the **slug** of a
   published story to test with (the part of its public link after `/play/`; if there is none, tell them to ask the writer to
   press **Publish** and send the link), (c) **how far they want to go** (the levels above; if unsure, level 1 for a game
   with gameplay in the middle of a story, level 0 otherwise), (d) what the game's gameplay moment is, if any (what starts
   it, what ends it, what the results are), (e) where the game draws, and whether it has its own audio and mute.
2. **Tell them which steps only a human can do**, and what to click: publish a story in the Studio (**Publish**, next to
   Save); copy the link; run commands that need their credentials; add their game to the Studio's editor (level 4 is a change
   in the Studio repository, so ask who maintains it). Never invent a slug or a Studio address.
3. **Work level by level, and show each result.** Get level 0 playing before level 1. After each level say what now works and
   what the person should see on screen, so they can check it.
4. **Read before you build.** Section 1 and 8 of `docs/GAME-INTEGRATION-STANDARD.md` say who owns what. The story names, the
   game decides. Do not put story knowledge into the game loop.
5. **Say what you did not do or could not test**, in the end, in plain words.

## Pitfalls we have met

- **The player needs its properties before it is on the page** (`bundle`, `engine`), or it fails when it mounts.
- **Your page's CSS does not reach inside the player** (it has a shadow root). Style the dialog with `::part()` (level 3).
  The player lets clicks through to your game in overlay mode except on its dialog; keep your buttons outside it.
- **Browsers start audio only after a click or key press.** Show a start button before the first story. Pause sound when the tab is hidden: see [AUDIO.md](AUDIO.md).
- **One music channel.** If your game starts its own music while the story is on screen (a victory theme), stop the story's
  voice yourself (`audio.stopVoice()` on the audio you share) and let the story's music be restored only when the story
  comes back (`active` true again).
- **Layers: the player is above the game.** Give the overlay a z-index above your HUD, and keep your own full-screen curtain
  above both.
- **Every file is an address in the bundle.** Make them absolute (level 0) and let your server send the right content type.
- **Answer a game event once.** A late or repeated answer is refused; one for an older session too.
- **Version check.** Compare `PLAYER_CONTRACT` once at start and show a clear error on a mismatch.

More help: [AUDIO.md](AUDIO.md) (sound that behaves: tab switch, iOS, victory songs) and [FAQ.md](FAQ.md) (known problems and their fixes).

## What the package gives you

| You need                             | It is                                       | Import                        |
| ------------------------------------ | ------------------------------------------- | ----------------------------- |
| To show the story on screen          | The player, a web component, `<vns-player>` | `vortex-game-kit/story`       |
| To run the story's logic             | The engine                                  | `vortex-game-kit/engine`      |
| To read a story file                 | The story format and its validator          | `vortex-game-kit/schema`      |
| To play and draw a Studio animation  | The animation runtime (see below)           | `vortex-game-kit/animation`   |
| Types and the player's version check | The protocol                                | `vortex-game-kit/protocol`    |
| To prove your hand-over is right     | Conformance tests                           | `vortex-game-kit/conformance` |
| To get a published story into a game | The importer, a command                     | `vortex-story-import`         |

### Drawing an animation

An animation made in the Studio is a JSON file (`AnimationDocSchema` in `vortex-game-kit/schema`). Each frame, work out
its pose at the time it has played (`samplePose`, or `sampleState` for a game object's states) and draw it into your own
2D canvas with `renderAnimation(ctx, doc, pose, { base, image })`: `base` is where it goes on your canvas (a matrix,
`[a, b, c, d, e, f]` as `setTransform` takes), `image` gives the loaded picture for an asset name. It draws with WebGL
on a canvas of its own, cut to the animation's box, and copies that into yours (lit per pixel, with painted reliefs);
without WebGL it draws with Canvas2D. Your game needs no WebGL of its own.

```ts
import { renderAnimation, samplePose } from 'vortex-game-kit/animation';

const pose = samplePose(doc, { clip: 'walk', time: elapsedMs });
renderAnimation(ctx, doc, pose, { base: [1, 0, 0, 1, x, y], image: (src) => pictures.get(src) });
```

**Emitters** (sparks, smoke, ghosts) need nothing of your own: the pose already holds each emitter's particles, worked
out from time (no simulation), so the same particles show when you replay or jump to a moment, and a looping clip set to
Play on loops without a seam (one set to Start over starts its emitters empty each time round, as it starts its nested
animations over). A clip that plays once or holds stops its emitters at its end, and what is alive then fades out. A particle stays where it was born when the emitter moves, unless the author chose "Moves with the
emitter". At most 256 are alive in one emitter, and an emitter may mix several colors. An emitter whose particles are copies of another animation needs
`animation: (src) => docs.get(src)` in the options of both `samplePose` and `renderAnimation`, as a nested animation
does (one kept inside the file is found without it). A game object should not hold an emitter (your game spawns its own
particles); the Studio says so when one does.

**Frames layers** (`type: 'sprite'`) need nothing of your own either. Each clip may give a Frames layer its own frames
(`clip.frames[layerId]`, each `{ src, cell?, duration }`), so one spritesheet can hold idle, walk and attack and each
clip plays its own cells. A Frames layer has a visible span beginning at zero in the containing clip: by default one natural
cycle, or `node.spriteLengths[clipId]` ms when explicitly extended. Loop and Ping-pong repeat within this span;
Once holds its last frame within it. All modes disappear at the end. Ping-pong does not repeat either endpoint.
Without a containing clip, playback continues normally. A Frames layer with no frames in the clip uses its own sheet or
frame list. `node.playback` controls loose-frame defaults; `node.framePlayback` can set an edited sheet-backed Frames layer's
default playback, falling back to `node.sheet.playback` and asset metadata. `node.spriteOverrides[clipId]` optionally
sets `playback`, `fps`, `offset` and `randomStart` for that placement in that clip only. Missing fields inherit the layer's
settings. Overrides do not change authored frame durations or layer or asset defaults; they follow clip rename, copy,
stretching, clipboard and nesting. Optional
`frameOffset` sets its starting frame and `randomStart` overrides the sheet's random start (stable per node id).
Pass `sheetOf: src => assetSheets.get(src)` to `samplePose`/`sampleState` for sheet playback and lifetime to be
resolved before picking. Both renderers also resolve natural sheet lifetime from their loaded image metadata. The pose says what shows (`picture`: `src`, and
`cell` when it is a cell of a sheet), and `renderAnimation` draws it; for cells, give the sheet's grid with the loaded
picture (`image: (src) => ({ image, width, height, sheet })`, the asset's `spriteSheet`). `animationAssetRefs(doc)`
(in `vortex-game-kit/schema`) lists every picture to load, the clips' frames included.
Frames may also carry `x`, `y`, `scaleX` and `scaleY` (optional: 0, 0, 1, 1). These align the drawing in the layer's
local pixels without changing its file or its children. The pose's `picture` keeps the alignment; both renderers and
hit testing apply it. Old frames keep their previous placement.
A frame may also change into the next while it shows. `motion` (`x`, `y`, `rotation` in degrees, `scaleX`, `scaleY`,
`opacity`; optional: 0, 0, 0, 1, 1, 1) moves the art around the layer's own origin, apart from its alignment, so
pictures of different sizes move together. `tween` (an animation easing) or `curve` eases motion, `tint`, `flash` and
`flashColor` toward the next frame's; left out (or `hold`), the frame holds and the next cuts in. `crossfade: true`
dissolves the next picture in over it, shaped like the tween (linear without one); `crossfadeDuration` (ms) makes it
run over the frame's last part only, done as the next frame comes in (the whole frame when longer or left out). Loop changes the last frame into
the first, Once holds it, Ping-pong plays each segment mirrored on the way back (`sequenceSegment`). The pose's
`picture.motion` is the motion at that moment (`pictureMatrix` applies it with the alignment), `fade` is the other
picture and how much of it shows, motion opacity is in `alpha`, and frame tint and flash are in `tint` and `flash`.
Both renderers draw it; old frames play as before.
A Frames layer may also store `frameCanvas: [width, height]` and `frameOrigin: [x, y]`, a stable authoring/export area for lining up different-sized
drawings without resizing the pictures. The origin is the layer's local pivot within this canvas. Studio fits the
combined frame bounds and keeps the origin stable while aligning, reopening and exporting, including bottom pivots. Studio adds new loose frames at 200 ms; select frames and edit Frame duration
to change their timing. Legacy `frameDuration` metadata stays valid but no longer controls added frames. The Studio frame editor previews the authored sequence with its own clock using the saved Frames layer playback
and random-start settings. Its PNG/ZIP export only downloads files for testing; it does not replace frames or delete
drafts. The main timeline shows a duration block, with frame ordering and alignment edited in the focused workspace.

**Editor guides.** `RenderOptions.overlayHidden` optionally takes the current animation's editor-hidden layer ids,
including descendants. It excludes their bones and pivot markers in the Canvas2D and WebGL overlay passes. It does
not change playback or draw opacity; a visible bone at opacity zero can still have an editing guide. Without this
option, runtime drawing is unchanged.

**In and out.** A layer may have a `visible` track in a clip: keys of 1 (shown) and 0 (not drawn), held until the next
key, so a layer can come in and go out, more than once, without keying opacity. A layer that comes in later has a 0
key at the clip's start. With no `visible` keys it is always shown; hidden, it hides what is inside it too, and its
pose's `alpha` is 0. A Frames layer may also start later in a clip (`spriteStarts`, ms per clip): it plays from there and is
not drawn before it. Each stretch a layer is shown in (a clip bar in the editor) plays a Frames layer or nested animation
again from its beginning, for a Frames layer at most its length; a plain hide and show is keyed opacity. Nothing to do on
your side: `samplePose` applies all of this (a nested animation's `elapsed`, a Frames layer's frame and `alpha`).

**Frame keys.** A clip may key which frame a Frames layer (`sprite`) shows: `tracks[layerId].frame`, a list of
`{ t, frame, play? }` (`AnimFrameKeySchema`) beside its tracks, as a nested animation's `state` keys are. `frame` is a cell
of its spritesheet counted from the sheet's `firstFrame` (any cell of a still sheet too), or a place in its frame list;
past the last, the last. Without `play` the key holds that frame from `t` until the next key, as the frame is set up
(alignment, scale, motion, tint, flash) and with no tween or crossfade toward the next: a picture swap, such as a hand
on a forearm bone switching between open, fist and point. With `play: true` the layer jumps to that frame and plays
on from there with the frames' own timing and its playback (Loop, Once, Ping-pong), tweens and crossfades included;
on a sheet that holds by itself (a still sheet, or `sheet.animated: false`) it plays the cells at the sheet's speed.
A key always cuts in. Before the first key the layer plays as it does with none, and each clip bar still restarts it:
only the keys inside the bar take over, from their times. Nothing to do on your side: `samplePose` picks the frame.
When it cannot read the sheet (no `sheetOf`), the pose carries `frameKey` (`{ frame, since? }`) and both renderers pick
the cell from the loaded sheet (`keyedSheetCell`). A runtime that does not know Frame keys plays the layer as if it had
none.
A Frames layer playing a spritesheet may also set `sheet.animated`: `false` holds its start frame (`frameOffset`) for its
whole clip bar instead of playing (a cel picked from the sheet; Frame keys pick others), `true` plays even a sheet set as
still, left out follows the sheet's own `animated`. Studio places new sheet layers with `false` and shows them as a
picture with a cel. `samplePose` and both
renderers apply it (`layerSheet`).

**Frame animation files.** A Frame animation now has its own format: `vortex-frame-animation`, version 1. Its
`canvas`, `origin`, `frames` and `playback` are direct fields, with optional `randomStart`, `fps`, `pivot` and
`imageSize`. Optional `frameSources` remembers source images for authoring independently of timeline occurrences;
retaining an unused source does not draw it. Full animation documents can carry the same inventory. Reference/usage
helpers preserve these sources. In a full animation clip, an explicit empty Frames list (`frames: { layerId: [] }`)
shows nothing; omitting the entry restores the layer's own frames/sheet. There are no layers, clips, states or profile
in a native frame file. `FrameAnimationDocSchema` validates it and
`parseAnimationAsset` returns its native data. Studio uses the same independent frame editing session in its
standalone editor (no Layers or Setup/Animate/Preview) and in a Frames layer inside a larger animation.

For drawing/importing, `parseAnimationDoc` accepts either file format and adapts a native frame file to an in-memory
animation (`frameAnimationView`). It preserves picture/cell references, holds, alignment, motion, crossfade, tint/flash,
canvas and pivot, so existing instance renderers need no separate drawing path. This adapter is not the stored file.
`animationAssetRefs` and `mapAnimationAssetRefs` also accept the native frame format. Earlier simple Studio
profile-`frames` files open with their original asset id and convert when next edited/saved; richer legacy files are
never silently flattened.

**Animation profiles.** Full animation documents use Standard (left out: layers on a timeline), Game object
(`sprite`: parts with bones, meshes and game-controlled states), or Effect (`effect`: layers played over something
else). The older `frames` profile remains readable for compatibility. An embedded Frames layer still has
`type: 'sprite'`, and a spritesheet is still one picture holding frames in a grid, played at one speed. A game object
and an effect hold no camera, scrolling or screen effects: your game owns the screen. An effect is something you put in, play once and remove. Its clip tells you when
it is done:

```ts
import { END_EVENT, markersPassed } from 'vortex-game-kit/animation';

// Each frame: the markers the clip passed since the last frame (-1 on the first, so a marker at 0 is heard).
for (const m of markersPassed(doc, 'slash', last === 0 ? -1 : last, elapsedMs)) {
  if (m.name === END_EVENT) removeEffect();
  else onMarker(m.name); // footstep, hit frame, spawn
}
```

`END_EVENT` (`'@end'`) comes only from an effect's clip that plays once or holds, after any marker at its end; a name
the author types always starts with a letter, so it never clashes. A game object's states hear their markers from
`advanceState`, which gives them back with the play.

**Screen effects** (Tilt-shift, Bloom) sit on a standard animation's camera and need WebGL; without it they are left
out and the rest draws as usual. A Shake on the camera shakes the whole view.

**Paths** need nothing of your own either: a layer that follows a path is placed on it by `samplePose`, at the Progress
its keys say, turning with the path when the author chose so. The path itself draws nothing.

The player, engine and schema are built from the same Studio source, so they always fit each other. **Do not copy the
Studio's engine or schema into your repository.** Install this package (`zod` comes with it):

```
pnpm add vortex-game-kit
```

The rules behind everything here are in `docs/GAME-INTEGRATION-STANDARD.md` in this package. Read sections 1, 4 and 8 when you
reach level 1.

## Before level 0: publish a story and bring it into the game

**In the Studio (the writer):**

1. Write the story, save it, and press **Publish** (next to Save). The Studio checks the story and lists problems instead
   of publishing one that would not play.
2. Copy the link it gives. It looks like `https://<studio>/play/<name>-<random>`. The part after `/play/` is the story's
   **slug**. The link stays the same when the writer republishes.

**In the game:** import the published story, which downloads the story and every picture, sound and video it uses into
your repository, so the game needs no Studio account or network connection at run time:

```
npx vortex-story-import <slug> <folder> --studio https://<studio-address>
```

This writes `public/story/<folder>/bundle.json` and the media next to it. Pictures come down at the size their use needs
(`--original` keeps the uploaded files). `--event <name>` stops the import if the story does not declare a host event your
game needs (repeat it for several). Put the command in a script (`"story:refresh": "vortex-story-import ..."`) and run it
again whenever the writer republishes; it is an explicit refresh, not a live link. The bundle is replaced only after
every file has arrived.

## Level 0: show a story

The game is the **host**: it owns the engine, the audio and the page. The player only draws the story and takes the
reader's clicks. A story's game events (a battle, a puzzle) are skipped on their default result when the host does not
claim them, so any story plays to its end with no gameplay.

**Character variants.** Published story bundles contain complete characters. Studio resolves library and story-local
variants before publishing, so a child and adult can have separate IDs while sharing names or color. Their portraits
are already chosen as a complete unit. Use each character's ID and fields as usual; the game does not implement
inheritance or interpret author-only `variantOf`, group, label or note fields. This keeps the player contract unchanged.

```ts
import { createEngine } from 'vortex-game-kit/engine';
import { ExportBundleSchema } from 'vortex-game-kit/schema';
import { PLAYER_CONTRACT, defineVnsPlayer } from 'vortex-game-kit/story';

// The version of what the player and a host agree on. Check it once, when you start.
const EXPECTED_PLAYER_CONTRACT = 1;
if (PLAYER_CONTRACT !== EXPECTED_PLAYER_CONTRACT)
  throw new Error(`Player contract ${PLAYER_CONTRACT}, this game expects ${EXPECTED_PLAYER_CONTRACT}.`);

defineVnsPlayer(); // registers <vns-player>

const bundleUrl = new URL('/story/my-story/bundle.json', location.href);
const bundle = ExportBundleSchema.parse(await (await fetch(bundleUrl)).json());
// The player loads each file from the address in the bundle, so make them absolute.
for (const asset of Object.values(bundle.assets.assets))
  if (asset.url) asset.url = new URL(asset.url, bundleUrl).href;

const engine = createEngine();
engine.load(bundle);

const player = document.createElement('vns-player') as HTMLElement & Record<string, unknown>;
player.bundle = bundle;
player.engine = engine;
player.addEventListener('exit', () => showMenu()); // the reader left from the end screen
player.addEventListener('restart', () => engine.start()); // ... or played again
document.body.append(player); // only after bundle and engine are set: the player needs both when it mounts
engine.start(); // last, so the player sees every view
```

Things that go wrong if you skip them:

- Set the player's properties **before** you add it to the page, and start the engine **after** it is there.
- Browsers start audio only after a click or key press. Show a "Start" button first (the player's first click unlocks it).
- Give the player room: it fills its parent, so size the parent.

## Level 1: hand over to your game and back

A story step of type **Game event** names an event and passes parameters. The story waits; your game runs its gameplay;
the game answers with an outcome the step lists, and the story forks on it.

```ts
const engine = createEngine();
engine.load(bundle, { hostEvents: ['my-battle'] }); // the events this game can run; the story's others skip

engine.subscribe({
  hostEvent(event) {
    // event.name, event.params (what the story passes in), event.outcomes (the answers it accepts)
    void playMyBattle(event.params).then((won) => engine.resume(won ? 'success' : 'failure'));
  },
});
```

- Answer each event **once**, with one of `event.outcomes`. Hide your gameplay when the story has the screen and show it when a
  hand-over begins.
- Keep story and game from importing each other: a small **bridge** file in your game subscribes to the engine and talks to
  your gameplay. The standard describes its shape (section 4, "A new game").
- A param the story does not set must leave your game's own default in place.

**In the Studio:** the writer adds a **Game event** step and picks the event. Any game works with no registration for the two
basic kinds the Studio gives every game: an event that **waits for a result** (win or lose, or outcomes you name) and a
**message** that does not wait. The editor shows the step in words and warns when the game does not support the event.

## Level 2: show the story over a running game

For a tutorial that talks over a live game (the dialog and portraits over the game, no background of their own):

```ts
player.mode = 'overlay'; // 'full' (default): the story has the screen
player.paused = false; // true while your game holds the story (your pause menu); sequences wait and the voice is cut
player.active = true; // false while something else is in full view (a full-screen battle): the player takes no keys
player.addEventListener('gameplay', (e) => {
  const [state] = (e as CustomEvent<['active' | 'paused']>).detail;
  // 'paused': the story holds the game while it talks, so lock your input and let the story take the click
  // 'active': an authored autoplay line talks over a game that keeps running, so leave your input live
});
```

Who has the click is the hard part: your game gives up its input before the story takes it, and the closing click must not
reach your game. Section 8 of the standard, and section 5 of its rules, describe it. Place `<vns-player>` over your game's
canvas, and keep your own buttons outside it.

**In the Studio:** the writer chooses the scene's presentation (a scene started over a game shows no background).

## Level 3: make it feel like part of your game

- **Audio and mute.** Pass your audio manager as `player.audio` and your mute setting as `player.mute` so the story's music and
  voices share your channels. Without them, the player makes its own.
- **Language.** Set `player.language` to one of `bundle.story.languages.available`, again when the reader changes it.
- **Controls.** `player.controls = false` hides the player's own language and sound buttons when yours are elsewhere.
- **Dialog style.** The player's styles live inside its shadow root, so a game restyles the dialog with CSS `::part()`:
  `dialog`, `dialog-name`, `dialog-face`, `dialog-text`, and for a line that plays by itself over a running game the same four
  prefixed `dialog-automatic`. Your stylesheet wins over the player's. Example: `vns-player::part(dialog-text) { font-size: 1.1rem }`.

## Level 4: make the editor understand your game

Until now the Studio treated your game as "any game". To make a writer's life better, tell the editor what your game can do:

1. **In the game**, declare what it supports (objectives, signals, their params and results) in a typed list, as the standard
   describes (sections 2, 3 and 6). The declaration is the source of truth. Check it with `checkDeclaration` from
   `vortex-game-kit/protocol` and the cases in `vortex-game-kit/conformance`.
2. **In the Studio** (this is a change to the Studio repository, made by whoever maintains it): add your game to the
   editor's list of games (`app/handover/games.ts`) with its id, name, icon, actions, params and outcomes, so a writer picks
   "My game: Start battle" from a menu, with labelled params, and gets warnings for results nothing reads.
3. **Keep the two lists in step** (standard, section 6) and republish and re-import a story after the game's list changes.

A game that only answers win or lose needs no Studio change at all (level 1 covers it).

## Before you say it works

- Run the conformance suite in your tests: `signalCases`, `handshakeCases` and `declarationCase` from `vortex-game-kit/conformance`.
- Play a real story from the first line to the end screen, through every hand-over, including a lost one if the event allows it.
- Say in your notes what you did not test.

## Paste this to your AI agent

Replace `LEVEL` with 0, 1, 2, 3 or 4 (do the levels below it first), and the story slug and Studio address with yours.

```
Add Vortex Studio story support to this game, up to level LEVEL.

1. Install the package: pnpm add vortex-game-kit
2. Read, in this order: node_modules/vortex-game-kit/AGENTS.md, then docs/START-HERE.md, then, from level 1,
   docs/GAME-INTEGRATION-STANDARD.md (sections 1, 4 and 8), all in the same folder.
3. Import the published story: npx vortex-story-import <slug> <folder> --studio <studio address>
   (and add it to package.json as a script so it can be rerun).
4. Follow START-HERE level by level. Do not copy the Studio's engine or schema into this repository, and do not edit
   anything inside node_modules.
5. Run the conformance tests from level 1, and play a story through.
6. Finish by saying what you did not do or could not test.
```
