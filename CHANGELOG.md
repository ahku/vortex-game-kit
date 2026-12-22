# Changelog

## 0.25.0

- **Portrait lighting plays consistently in games.** The player, engine, schema and animation runtime are synced
  from Studio 0.44.0. Per-character brightness, temperature, saturation and contrast are preserved across expressions,
  later steps and restored saves, without changing other portraits or image transparency. Objects use the same
  color adjustments. `PLAYER_CONTRACT` remains 1.
- **Reusable portrait recipes travel with a story.** The schema accepts named lighting presets in story settings.
  Applied portraits store independent values, so changing a saved recipe does not retroactively change characters.
- **Current Studio stories import without an older schema in the way.** The refreshed runtime includes current
  character variants/groups, image settings and story presentation fields. Existing stories keep their defaults.

## 0.24.0

- **A game can say which graphics it draws.** The layer editor description has a new optional list `graphics`:
  `sheet` (uniform grid spritesheets), `sliced` (sprite atlases) and `frames` (standalone Frame animations). Without the
  list, `animation` in `pictureFields` still means grid sheets only, and an explicit empty list means none of them. An
  atlas picture lists up to 256 cel boxes `[x, y, width, height]` in whole source pixels in `animation.slices`, with
  optional `sliceNames`; for `frames` the picture's `src` is a `vortex-frame-animation` file. Unknown kinds are refused
  and a game that declares nothing reads as before. See `docs/PREVIEWER-STANDARD.md`.
- **Player, engine, schema and animation synced from Studio v0.33.0** (they were from 0.27.0). Animation clips can key
  which frame a Frames layer shows (`tracks[layerId].frame`, a list of `{ t, frame, play? }`), and a Frames layer playing a
  spritesheet can hold its start frame with `sheet.animated: false`. A runtime that does not know Frame keys plays the
  layer as if it had none. Both are described in `docs/START-HERE.md`. `PLAYER_CONTRACT` stays 1, and stories play as
  before.

## 0.23.0

- **Terrain and regions can be free-form.** `ShapeEditorConstraints.convex` is now a boolean in the layer editor
  description. `convex: false` lets an author draw any simple polygon (dents allowed, edges may not cross), with the
  game's own `maxPoints` (up to 100). Only `terrain` and `regions` may declare it: they are tested for what is inside
  them, never collided with. Collision walls, sections and rectangular collections still need `convex: true` and a
  descriptor that declares `false` for them is refused. Every existing descriptor says `true` and reads as before; a
  Studio built against 0.22 refuses a descriptor that declares `false`, so a game raises its kit version first. No
  protocol or map-schema version changes.

## 0.22.2

- **The story player mounts again in a game** (built from the Studio at v0.23.5). Since 0.21.0 the player failed to mount
  outside the Studio with `TypeError: t.languageKey is not a function`, because the stand-alone build left the helper that
  maps a story's language to the page's `lang` attribute undefined. The player now carries it itself, so a game needs
  nothing extra. A game that added a `languageKey` of its own as a workaround can remove it.

## 0.22.1

- **Portraits.** A dimmed portrait keeps its dimmed look while it fades out. A portrait that jumps across the stage fades
  out, is gone for a beat and fades in, with its speech bubble following. A line that places the speaker's picture no
  longer sends away a portrait the step places itself.
- **Fades play the same every time** (built from the Studio at v0.23.1). Portraits and sequence pictures fade along a
  gentler curve, and a portrait or sequence picture that is not loaded yet waits for its picture before it fades in, so
  a fade is no longer cut short by a slow first draw. The pictures of coming steps are decoded ahead of time. A
  sequence's clock starts when its first pictures are drawn.
- **A held sequence keeps its pictures** while it hands over to its held picture, so a scene fade covers them instead of
  them blinking out first. Pictures that only move, or are Animated with no opacity keyframes, fade like the others.
- **A scene started from its title** shows the scene at once and fades the title card in. No story format change:
  `PLAYER_CONTRACT` stays 1, and stories play as before.

## 0.22.0

- **Scenes can clear what the scene before left** (built from the Studio at v0.23.0). `settings.sceneReset` sets the
  story's default and `scene.meta.reset` overrides it for one scene, each with `people`, `world` and `music`. People takes
  the portraits, objects and pictures off the stage, world puts the mood, dimming and backdrop look back to normal (the
  background stays), and music stops the music. The first scene and scenes the game starts over the game never clear.
  A story with no setting clears nothing, so stories made earlier play as before. `vortex-game-kit/schema` exports
  `SceneResetSchema`, `resolveSceneReset` and `sceneResetOps`.
- **Sequence pictures and videos** can be flipped (`flipX`, `flipY`) and turned by a fixed `rotation` from -360 to 360
  degrees. A sequence step accepts `fadeInMs` (0 to 10000) to fade in. The player loads the pictures of coming sequences
  ahead of time.
- **A stage clear removes only what it names.** `clear` with `what: "portraits"` no longer also removes objects and
  pictures, and `what: "objects"` no longer removes the portraits. A published story that relied on the old behavior
  keeps those objects on stage.
- **Portraits and bubbles.** A portrait that moves a long way across the stage fades out and in at its new place instead
  of sliding, and the speech bubble waits for its speaker. A clear set to run before the step holds a sequence until the
  portraits are gone.
- **Screen effects and sounds on a scene's first step** play when the step shows, not under the scene's fade.
- **Update before you import new stories.** A game on 0.21.x refuses a story that uses `reset`, `flipX`, `flipY`,
  `rotation` or `fadeInMs`. Stories that use none of them are unaffected. `PLAYER_CONTRACT` stays 1.

## 0.21.0

- **Speech bubbles** (built from the Studio at v0.22.0). A bubble no longer waits when its speaker is already standing on
  the stage; it waits only while the portrait is arriving with that line. When the speaker changes, the new bubble fades
  in over a short moment instead of jumping. Fixed boxes and narration are unchanged.
- **Scene title over a sequence.** The scene title in the top-left corner is drawn above a sequence, like the story title and
  the reading progress.
- **Portrait crops can stand partly outside the frame.** `PortraitCropSchema` accepts `x` and `y` from -100 to 200 (it was 0
  to 100), and the picture is placed from them in pixels, so the old values look exactly as before.
- **Update before you import new stories.** A character whose dialog portrait was dragged past the frame has a crop that the
  schema in 0.20.x refuses, so a game on an older kit refuses that story. Stories made earlier are unaffected.
- **New in the schema.** `characterChanges` (the changes an AI app proposes for a character, with `parseCharacterChanges`,
  `applyCharacterChanges` and `describeCharacterChanges`), `RequestedFileSchema` and `MAX_REQUESTED_FILES` for files a story
  asks its author to supply (editor only, not in a published bundle), and `AssetOrigin.replaced`. A game does not need any of
  them. `PLAYER_CONTRACT` stays 1.

## 0.20.0

- **Portraits turn toward the center by themselves** (built from the Studio after v0.19.0). A character, or a single
  expression, can now say which way its picture looks: `looks` is `right`, `left` or `front` (straight at the viewer).
  A picture that looks the wrong way for its side is mirrored automatically, so a character moved to the right of the
  stage faces the middle; pictures that look at the viewer, and characters with no `looks`, are never mirrored this
  way. A line's own flip still works on top. `vortex-game-kit/schema` exports `LOOKS`, `LooksSchema`, `looksOf` and
  `autoFlip`.
- **Update before you import new stories.** Characters made in the Studio from now on carry `looks: "right"`, and the
  schema in 0.19.x does not know that field, so a game on an older kit refuses a story that uses such a character.
  Characters made earlier are unaffected. `PLAYER_CONTRACT` stays 1.
- **Scene title card.** The big title no longer cuts off the bottom of letters such as g and y.
- **AI drafts.** `storyDraftJsonSchema` accepts `subtitle`, `location`, `time` and `background` on a scene.

## 0.19.1

- **Scene starts and fades in the story player** (built from Studio v0.17.1). A scene that opens with a Fade step now shows
  its title card after the fade, not during it. The small scene title in the corner fades with the picture when a scene
  ends, stays through the closing fade, and waits for the big title card in the next scene.
- **New scene timing defaults** in `vortex-game-kit/schema`: a 1.5 s pause between scenes (`DEFAULT_SCENE_GAP_MS`), a
  3.5 s scene title (`DEFAULT_SCENE_TITLE_MS`) and a 1 s pause after it (`DEFAULT_SCENE_TITLE_GAP_MS`). A story that sets
  its own times keeps them; one that does not now uses these.
- **Engine and schema.** `engine.load` accepts an optional `hostEventSteps` (event steps, by id, the host handles on top of
  `hostEvents`), and `vortex-game-kit/schema` exports `branchingEventSteps`. Both are additive and used by the Studio's
  preview. `PLAYER_CONTRACT` stays 1.

## 0.19.0

- **Published on npm.** `pnpm add vortex-game-kit`. `dist` is built when the package is packed and is no longer committed;
  pushing a version tag publishes it (with provenance) through the Publish workflow. Projects that install from a tag
  tarball keep working up to v0.18.0 and should switch to the npm version.
- **The story player.** New entry `vortex-game-kit/story`: the studio's player as a web component, `<vns-player>`, to draw
  a story a game's own engine is running, with overlay over a running game, shared audio and mute, and an end screen. It is
  built in the studio and copied in with a stamp; a test checks the copy against it.
- **Player contract.** `vortex-game-kit/protocol` gains `PLAYER_CONTRACT` (1), `PlayerProperties`, `PlayerEvents`,
  `PlayerMode`, `PlayerGameplay`, `PlayerMute` and `PlayerAudio`. Additive: `PROTOCOL_VERSION` and the manifest version
  are unchanged.
- **The story engine and schema.** New entries `vortex-game-kit/engine` and `vortex-game-kit/schema`, built from the
  studio's own packages and copied in with a stamp, so a game no longer needs private copies of them to run a story. The
  package now depends on `zod` (used by `schema` and `engine` only).
- **The story importer.** `npx vortex-story-import <slug> <folder> --studio <address>` downloads a story published in the
  Studio and its media into a game, as the games used to do with their own script.
- **Start here.** New `docs/START-HERE.md`: play a story in a game in levels, from showing one on its own to a game the
  editor knows, with the editor side of each level and a prompt to hand to an AI agent.
- The integration standard has a new section 8, "The story player in a game".
- `PlayerProperties` gains `language`, and the protocol names the dialog's styling hooks (`PlayerPart`, for `::part()`).
  Additive; `PLAYER_CONTRACT` stays 1.
- The Publish workflow publishes a hyphenated tag (`v0.19.1-next.1`) as a prerelease under the npm tag `next`; a plain tag
  stays `latest`. `docs/PLAYER-RELEASING.md` describes the three lanes (local, `next`, `latest`).

## 0.18.0

- A `number` field may declare `step`: how much the arrows and dragging change it by, while typing still accepts any
  decimals (hit points that step by 1 but may be fractional). Without it an editor steps by 1 for an integer and 0.1
  otherwise. Existing games and editors are unaffected; protocol and manifest versions are unchanged.

## 0.17.0

- A `text` field of a `units` descriptor may declare `suggestFrom`: the path, in the other units, of the values it is
  usually one of (the group tags the other units have). An editor offers them as a pick list and still lets the author
  type a new one. Presentation only; nothing is checked. Existing games and editors are unaffected; protocol and
  manifest versions are unchanged.

## 0.16.1

- Same as 0.16.0, released again under a new tag so projects that cached the first 0.16.0 download pick it up.

## 0.16.0

- A field on the `units` descriptor may declare a `base`: the path to the value it overrides in the character's own
  data (hit points, movement, reach). An editor shows that value as what the field is when left empty, marks a field
  that overrides it and lets the author go back to it. Existing games and editors are unaffected; protocol and
  manifest versions are unchanged.

## 0.15.0

- A range on the `units` descriptor may name another range in `plus` and add its radius to its own, so an editor can
  draw how far a character threatens (moving, then reaching) as one circle.
- A single `reference` field may give an `unsetLabel`, the entry that clears it.
- A property group may set `open: true` to start unfolded.
- A reference field may set `excludeSelf` so a row is never offered itself (a section that goes on to another one).
  Existing games and editors are unaffected; protocol and manifest versions are unchanged.

## 0.14.0

- Optional `translations` in the manifest: the game's own texts in other languages, keyed by the text as written, with
  `translationsFor` and `translateTexts` to apply them to the labels, help and titles of a descriptor. Games no longer
  show English-only forms in an editor set to another language. Existing games are unaffected.
- A number field may declare a `unit` (such as `%`) that an editor shows after it, and a range's `fallback` may name a
  `shareField`: a number on the row, in percent, that sets how much of another range it covers (a wake range as a
  percentage of the movement radius). Existing games and editors are unaffected; protocol and manifest versions are
  unchanged.

## 0.13.0

- Optional `sections` on the layer descriptor: named convex areas of a long battle, drawn with the same polygon tools
  and limits as `regions`, plus game-declared per-section `fields` (title, start point, next section, healing) and an
  optional `previewStart` path where an editor writes the section a preview should begin in, in the copy sent to the
  game only. Editors can author sections without knowing how a game moves between them. Existing games and editors
  are unaffected; protocol and manifest versions are unchanged. Like the other editor descriptors it is experimental.
- Optional `tag` and `ranges` on the `units` descriptor: the form field an editor shows beside a character's name (a
  group tag), and distances (movement, waking) it can draw as circles around the selected character.

## 0.12.0

- Optional `libraryGroups` and `definitions` on the `units` layer descriptor: how the character library sorts kits, and
  where an editor puts the authored characters a map uses when it sends the map to the game.
- Optional `shortcut` message (game to editor, `toggle-preview`) so a game can pass the editor's preview shortcut on
  while it has the keyboard. Existing games and editors are unaffected; protocol and manifest versions are unchanged.

## 0.11.0

- Add optional `units` to the layer descriptor: a row list of placed characters with game-declared per-row settings,
  the `kit`, `position` and optional `character` locations. Editors can offer a character library and a per-unit
  inspector without knowing combat rules. Existing games and editors are unaffected; protocol and manifest versions
  are unchanged. Like the other editor descriptors it is experimental and was written from one game.

## 0.10.0

- Add optional `sizing` to the character editor descriptor: `width`, `collisionRadius` and `movementRadius`, each a safe
  path to a numeric property the descriptor declares. Editors can highlight those fields in the preview and offer
  proportional resizing. The game receives the field in focus as a transient hint at `previewPath`, never saved.
- Document the optional `animated` field of a spritesheet definition (default true for existing sheets). When false the
  grid and playback settings are kept but the sheet always draws its first frame.
- Mark the layer and character editor descriptions experimental in the docs: they were written from one game. Fix the
  install line in the README and AGENTS.md.
- Existing games and published stories remain compatible; protocol and manifest versions are unchanged.

## 0.9.0

- Add optional game-declared character editing: presets, base properties, layered body/front/rear artwork,
  state grouping, setup steps, independent Idle inheritance, safe sheet layouts and inspection hints.
- Describe ordered image-frame sequences and optional Idle/front blinking without introducing gameplay logic.
- Add the optional frame-motion capability for local position, scale, rotation, timing, tweening and mirroring.
- Validate capability declarations and safe authoring paths; preserve other content when a character declaration
  is unsupported. Export the character descriptor types and reader through the pure protocol entry point.
- Document shared graphic animation/appearance defaults and stable randomized sprite starting frames.
- Existing games and published stories remain compatible; protocol and manifest versions are unchanged.

## 0.8.0

- Optional layer `enablement` capability for game-owned enabled/disabled items and an independent backdrop flag.
  Disabled authoring records are retained; games apply enablement before preview and play.
- Validate safe, non-overlapping backdrop enablement paths. Existing descriptors stay valid; protocol and manifest
  versions are unchanged. Studio can also filter its own editor-disabled items without requiring this capability.

## 0.7.0

- Add optional `regions`, `events` and `battle` declarations to the layer editor descriptor. Games declare their
  own map paths, fields and limits; the kit introduces no gameplay rules.
- Event regions reuse convex polygon geometry, presets and constraints. Trigger lists declare stable row IDs,
  scalar defaults and a maximum item count.
- Add shared map-property descriptors and readers for text, number, boolean, single/multiple choice and
  single/multiple reference fields. References point to ID-bearing lists in the map, with optional display labels.
- Support conditional fields, required values, numeric bounds, integer constraints, text lengths and typed defaults.
  Optional groups, default-choice labels and empty-reference guidance describe how editors present the forms.
- Preserve the distinction between absent values, explicit `false` and empty lists. Optional multi-value fields can
  declare `emptyIsDefault` so clearing them restores the game's absent-field default.
- Validate safe paths, overlapping write/collection paths, field groups, choices and defaults. Trigger fields cannot
  overwrite row IDs. Export the new types, readers and safe-path helpers from `vortex-game-kit/protocol`.
- Document editing/reset behavior, unknown-field preservation and character-reference boundaries. Existing layer
  descriptions remain valid; protocol and manifest version numbers are unchanged.

## 0.6.0

- Add optional collision shape declarations with game-owned presets, safe scalar properties and shared convex
  geometry constraints.
- Add optional rectangle-list declarations with mapped coordinate keys, game-owned groups, presets, fields and
  limits.
- Add an optional stage backdrop-fit path with standard stretch/contain/cover values and safe-path validation.
- Support game-declared monochrome SVG path icons for terrain, collision and rectangle families, plus per-type and
  per-preset overrides. Icons can declare finite view boxes and evenodd fill rules, with family-icon fallback.
- Add optional `shortDesc` metadata to keep short type/preset labels separate from explanatory text. Accept
  `description` as a legacy input alias and return `shortDesc`.
- Existing picture and terrain descriptions remain valid.

## 0.5.0

- Add the optional terrain editor descriptor: a game declares its terrain collection path, terrain kinds and convex
  polygon geometry constraints, allowing editors to author terrain without hard-coding game rules.

## 0.4.1

- Layer editor description: `layer` is now an optional picture field, and a descriptor may give `defaultBand`, the band
  of a picture with no `layer`. Without `defaultBand` every picture still needs a `layer`. `LAYER_REQUIRED_FIELDS` no
  longer lists `layer`; `LAYER_OPTIONAL_FIELDS` does.

## 0.4.0

- The layer editor description (`docs/PREVIEWER-STANDARD.md`, section 10): a game with a 2D map of pictures on a stage
  adds `layers` to a manifest `content` entry, so a layer editor can open its maps. The editor owns the picture field
  names (`id`, `src`, `x`, `y`, `width`, `layer`; optional `rotation`, `flipX`, `flipY`, `anchor`, `sortY`, `parallax`,
  `animation`); the game says where things are, the depth bands and its own extra fields.
- `vortex-game-kit/protocol`: `LAYER_EDITOR_VERSION` (1), `readLayerEditor`, `valueAt`, `checkLayerEditorAgainst` (for
  a game's own tests, run over every shipped map), `LAYER_REQUIRED_FIELDS`, `LAYER_OPTIONAL_FIELDS` and the types.
- `readManifest` leaves out a broken or newer `layers` and reports it in a new `warnings` list (present only when not
  empty); the manifest is still accepted. `MANIFEST_CONTRACT` stays 1.

## 0.3.0

- The manifest (`docs/PREVIEWER-STANDARD.md`, section 9): a game serves `vortex-manifest.json` so an editor can learn
  its id, name, content kinds and abilities when the game is added. `vortex-game-kit/protocol`: `MANIFEST_CONTRACT`
  (1), `MANIFEST_PATH`, `readManifest`, `manifestUrl`, `GameManifest` and friends.
- Three optional previewer messages, each answered by the game: `validate` (`validated`), `references`
  (`referenced`) and `migrate` (`migrated`). New: `previewerValidate`, `previewerReferences`, `previewerMigrate`;
  `readPreviewerMessage` and `readPreviewerReply` know them.
- `vortex-game-kit/conformance`: `PreviewerSubject` may give `supports` and `oldMap`; `previewerCases` then also runs the
  cases for those messages. A game that gives neither is tested exactly as before.
- `PREVIEWER_PROTOCOL_VERSION` stays 1: an older game answers a new message with `bad_message`. Code that switches over
  `PreviewerIncoming` or `PreviewerOutgoing` now has more cases to handle.

## 0.2.0

- The previewer standard (`docs/PREVIEWER-STANDARD.md`): how a game lets Vortex Studio show a map in the real game, in
  an iframe, with pictures taken live from the studio. Its checklist is written for people and AI agents.
- `vortex-game-kit/protocol`: `PREVIEWER_PROTOCOL_VERSION` (1), the previewer message types, `readPreviewerMessage`,
  the `asset:<id>` rule (`assetRef`, `assetIdOf`, `isAssetRef`), `isSafePictureUrl`, and the editor's helpers
  (`assetIdsIn`, `previewerUrl`, `previewerLoad`, `previewerCommand`, `readPreviewerReply`).
- `vortex-game-kit/conformance`: `previewerCases`, the rules for a previewer's message handling.
- No change to the story protocol: `PROTOCOL_VERSION` stays 1.

## 0.1.0

- The game integration standard, now kept in one place.
- `vortex-game-kit/protocol`: handover types, the standard outcomes and events, the `game:*` message types, declaration
  and message validators, and `PROTOCOL_VERSION` (1).
- `vortex-game-kit/conformance`: test cases any game can run for the message rules, the handshake and its declaration.
