# Making a Short

- `rig.cjs`: Bullgy as a puppet (eyes, lids, mouth, arms, horns and curl each move on their own).
- `pilot.cjs`: Short 1, acting, camera, room and captions. `pilot_sound.py`: its sound effects, music and voice mix, all synthesised except the voice.
- `voice-a-env.json`: loudness of the voice for each frame, drives the mouth.

```
FONTS=<node_modules/@fontsource> bash run.sh frames
python3 pilot_sound.py voice-tests/A-nervous-whisper.mp3 sound.wav
ffmpeg -framerate 30 -i frames/f%04d.jpg -i sound.wav -c:v libx264 -crf 18 -pix_fmt yuv420p -c:a aac -b:a 192k -af loudnorm=I=-14:TP=-1.5 -ar 44100 -shortest -movflags +faststart short.mp4
```

## Short 2, "loading"

`rig.cjs` now holds the whole crew (`who: 'wick'`, `'soon'`, `'stone'`, `'march'`, `'topp'`, `'monty'`). `stage.cjs` and `synth.py` are shared by every new Short.

```
FONTS=<node_modules/@fontsource> bash short.sh loading.cjs frames
python3 loading_sound.py sound.wav
```
then the same ffmpeg line. Voices: Bullgy is A (Timmy), March is C (Axel, `RIxlkEgVTlW2XuYWyYjL`). `voice_env.py` turns a recording into mouth movement.

## Short 3, "below mint"

Same steps with `below_mint.cjs` and `below_mint_sound.py`. The hat NFT is the `card` function; the staircase gets one step per price (`N`, `hopT`).

## Long 1, "why it sucks to be a full-time crypto trader" (16:9)

Everything is in `long-01/`. `script.txt` holds the lines, `timeline.py` places every line and word (`PRE` = silence before a line), `wide.cjs` is the stage, `sets.cjs` the rooms and props, `part1..4.cjs` the shots, `sound.py` the mix, `thumb.cjs` the thumbnail, `post.md` the title and description.

```
cd long-01 && python3 timeline.py
node long.cjs <gochi.woff2> <luckiest.woff2> frames        # add "12,40.5" or "200-300" for part of it
python3 sound.py sound.wav
```
Shots start from word times, so a changed line moves its shots and sounds with it. The full render can be split into ranges and run side by side.

## Short 4: the gap
`VW=1080 VH=1920 FONTS=<@fontsource folder> bash short.sh gap.cjs <outdir> 0-61.8`, sound `python3 gap_sound.py sound.wav`. Frames are named `f%05d.jpg`. Post text: `short-04/post.md`. Look: steady lines, one real room with light and depth, one plain subtitle strip, one story per Short. `interview.cjs` is the first version, not used. Voices: `cast/cast.md`.

## Short 5: dear me
`letter.cjs` (pictures, borrows its helpers from `gap.cjs`), `letter_sound.py` (sound), `letter_vo.json` (where each line of speech sits, used by both). Output and caption in `short-05/`. Same render steps as Short 4.
