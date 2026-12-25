# SpeakEasy

Practice spoken Hindi and English with **29 prompts**. Choose a sound, word or sentence, listen to a spoken example, then compare your own response with the browser's transcript.

[Try SpeakEasy](https://samirchauhan1.github.io/SPEAKEASY/) · [Contribute](CONTRIBUTING.md) · [Report a bug](https://github.com/Samirchauhan1/SPEAKEASY/issues/new/choose) · [MIT license](LICENSE)

<img src="docs/english.jpg" width="255" alt="English practice screen showing Rabbit and the R sound"> <img src="docs/hindi.jpg" width="255" alt="Hindi practice screen showing कमल and the क sound">

## Try a one-minute exercise

1. Select **Start practice**, then **Continue** and **Words**.
2. Pick **English → Rabbit** or **हिंदी → कमल**.
3. Select **Play Pronunciation** to hear an example. The available voices depend on your device.
4. Select **I'm Ready to Record**. Hold the microphone button while speaking, then release it. With a keyboard, focus the button and hold Space or Enter.
5. Review the transcript. Retry the prompt or submit to see the number of attempts for this round.

**Privacy.** Speech recognition requires microphone permission and may send audio to a browser provider's speech service. SpeakEasy does not store voice recordings. Use the supplied prompts and avoid sharing sensitive information. If transcription is unavailable, try Chrome or Edge on HTTPS or localhost and check site permissions.

**Prototype for ages 16+.** A transcript can contain errors. SpeakEasy provides no pronunciation score or clinical assessment. The dashboard, profile, exercise completion labels and video catalog use sample data. Practice history resets between sessions.

## Run locally

Use Node.js 22.12 or newer on the 22.x line, or Node.js 24, with npm.

```sh
git clone https://github.com/Samirchauhan1/SPEAKEASY.git
cd SPEAKEASY
npm ci
npm run dev
```

Open [localhost:5173/SPEAKEASY/](http://localhost:5173/SPEAKEASY/) or the address Vite prints. The base path matches the GitHub Pages deployment.

| Command | Purpose |
| --- | --- |
| `npm test` | Check prompt IDs and literal navigation targets |
| `npm run typecheck` | Check TypeScript without emitting files |
| `npm run build` | Build the production app in `dist/` |
| `npm run preview` | Serve the production build locally |

## Where to start in the code

The app uses React 19, TypeScript, React Router, Vite and Tailwind CSS.

- [Routes](src/App.tsx) and [session state](src/context/AppContext.tsx) connect the practice screens.
- [Exercise list](src/screens/ExerciseList.tsx) defines 12 sounds, 10 words and 7 sentences across both languages.
- [Practice screen](src/screens/Exercise.tsx) uses browser speech synthesis and recognition. [Results](src/screens/Result.tsx) summarize the round.

## Help improve SpeakEasy

Useful next steps include a text-only path for browsers without recognition, sharing one prompt catalog between screens, and replacing sample history with opt-in progress tracking. See the [contribution guide](CONTRIBUTING.md) for test scenarios.

Samir Chauhan maintains this project. The original code is available under the [MIT license](LICENSE). Third-party dependencies retain their own licenses.
