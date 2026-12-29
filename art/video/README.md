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
