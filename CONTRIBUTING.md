# Contributing to SpeakEasy

Start with the [local setup](README.md#run-locally). Fork the repository, create a branch and keep each pull request focused on one change.

## Report a problem

Search [existing issues](https://github.com/Samirchauhan1/SPEAKEASY/issues) first. Include the browser version, device, exercise and exact steps. For example, tell us whether **Words → हिंदी → कमल** displays the wrong prompt or whether playback fails after you select it. Omit personal details, speech recordings and private transcripts.

## Add an exercise

1. Add the item to the correct language and category in [ExerciseList.tsx](src/screens/ExerciseList.tsx). Use a unique ID.
2. Add the same ID in [Exercise.tsx](src/screens/Exercise.tsx). Check the displayed text, sound and tip. For sentences, update the sentence ID list too.
3. Check pronunciation with the selected language and ask a fluent speaker to review new language content. Update the README totals.

## Verify a change

Run `npm test`, `npm run typecheck` and `npm run build`. Use `npm run preview` to test the built app.

| Scenario | Expected behavior |
| --- | --- |
| English word and Hindi sentence | The selected prompt appears in the intended script |
| Focus the microphone and hold Space | Releasing the key opens review in a supported browser with permission |
| Deny microphone permission | The interface explains the error |
| Try twice, then submit | The summary shows two attempts and the selected prompt |
| Return to the dashboard | The dashboard opens with sample data clearly labeled |

Describe what you tested, including any skipped cases. For layout changes, attach screenshots with sample data at narrow and wide widths. Keep generated files and installed dependencies out of commits.
