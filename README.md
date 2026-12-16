# Wortzimmer

Wortzimmer teaches vocabulary through three interactive 3D rooms. Choose
a room at the top of the screen to switch lessons:

- **Das Wohnzimmer** — learn 27 German nouns with articles and English translations.
- **Omas Wohnzimmer** (*Babkina obývačka*) — learn 37 Slovak nouns with German
  translations. Start at the green sofa under the landscape and wall clock.
  Look for painted eggs on the coffee table, then rotate the room to find the
  glass cabinets and Christmas tree.
- **Omas Küche** (*Babkina kuchyňa*) — learn 24 Slovak nouns with German
  translations. Explore the kitchen cabinets, sink, dining table and baking items.

The rooms are simplified models based on real interiors. The app builds the
furniture and textures in code. It includes no people or reference photos.

## Features

- Explore a cutaway 3D room with drag, pinch, zoom, and rotation controls.
- Select a room object or a labeled pin to open its vocabulary card.
- Browse and search words in either language of the selected lesson.
- Hear local pronunciation audio in German or Slovak.
- Review gender, plural forms, and three translated example sentences.
- Follow synonyms, specific types, and related words up to three links from each room word.
- Switch rooms without losing the current word or progress in each lesson until reload.
- Use the word list and vocabulary details without WebGL.

## Built with

- Vite
- Vanilla JavaScript
- Three.js
- HTML and CSS
- Node.js tests

## Run locally

Use Node.js 22.12+ and npm. No Python setup is needed.
In Git Bash, enter the project folder and install dependencies once per checkout:

```sh
cd ~/projects/wortzimmer
npm ci
```

To start the app and open your browser:

```sh
npm start
```

Keep the terminal open. Press `Ctrl+C` there to stop the server.
Alternatively, `npm run dev` prints the local URL without opening a browser.
Use a browser with WebGL 2 enabled to view the room.

Run only **one** of these commands at a time. If Vite reports another dev
process, open the URL in that message or stop the original server with
`Ctrl+C` before starting a new one.

Use `npm test` to check the vocabulary, `npm run build` to build the static site
in `dist`, and `npm run preview` to serve that build locally.

## GitHub Pages

Each push to `main` runs the [Pages workflow](.github/workflows/pages.yml).
It tests the app, builds it with `npm run build -- --base=/wortzimmer/`, and
publishes only `dist` to [Wortzimmer](https://ivetasarfyova.github.io/wortzimmer/).
Keep **Settings → Pages → Source** set to **GitHub Actions**. Publishing the
repository root skips Vite's processing of Three.js, fonts, and audio paths.
The generated `dist` folder does not need to be committed.

## Explore

- Drag to rotate, scroll or pinch to zoom, or use the view controls. The nearest
  walls disappear as you rotate. Turn around to find the door.
- Select an object or dot to see its name and translation.
  Select **More details** for gender, plural, and three translated examples.
- Open **Synonym map** on the word card to explore a separate window. For example,
  follow *das Sofa* → *die Couch* → *die Schlafcouch* → *das Schlafsofa*.
  Each label describes the link to the preceding word, not necessarily to the
  original word. Close the map or press Escape to return to the same card.
- Use **Word list** to search in either language, including terms in the maps.
  Each result opens the corresponding room word. Use the arrows to step through
  the room's words.
- The speaker button plays the German article and noun or the Slovak noun. Click again to replay
  from the start. No system voice or external speech service is required.
  The word list and examples work without WebGL.

The word keys in [words.js](./words.js), [slovak.js](./slovak.js), and
[kitchen-words.js](./kitchen-words.js) match selectable groups in
[room.js](./room.js), [oma.js](./oma.js), and [kitchen.js](./kitchen.js), respectively.

Pronunciations were generated locally with Piper's
[German Thorsten high voice](https://huggingface.co/rhasspy/piper-voices/tree/main/de/de_DE/thorsten/high)
and [Slovak Lili medium voice](https://huggingface.co/rhasspy/piper-voices/tree/main/sk/sk_SK/lili/medium)
(CC0 training datasets). Each WAV filename matches a word key. Store German clips
with articles in [public/audio](./public/audio) and Slovak clips without articles
in [public/audio/sk](./public/audio/sk).
