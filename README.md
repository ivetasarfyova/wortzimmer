# Wortzimmer

Learn German by exploring a 3D living room. The model is a simplified interpretation
of a real room. Furniture, art and textures are generated in code; no reference
photos are stored in the project.

## Run locally

Use Node.js 22.12+ and npm. From the project folder:

```sh
npm ci
npm run dev
```

Open the local URL printed by Vite in a browser with WebGL 2 enabled.
Use `npm test` to check the vocabulary, `npm run build` to build the static site
in `dist`, and `npm run preview` to serve that build locally.

## Explore

- Drag to rotate, scroll or pinch to zoom, or use the view controls. The nearest
  walls disappear as you rotate. Turn around to find the door.
- Select any object or dot for the German noun, its article and English meaning.
  Select **More details** for gender, plural and three translated examples.
- Use **Word list** to search in either language, or the arrows to step through
  all 27 words. Explored words are tracked until you reload.
- The speaker button uses the browser's speech synthesis and requires German
  voice support. The word list and examples work without WebGL.

The word keys in [words.js](./words.js) match selectable groups in
[room.js](./room.js). The interface and model use local assets at runtime.
