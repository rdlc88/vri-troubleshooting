# Deaf Access Training

Scenario-based elearning for healthcare staff on communicating with Deaf patients. Learners make choices and see the consequences. Work in progress.

**Live site:** published with GitHub Pages (link in the repo's About panel).

## What's here

| File | What it is |
|---|---|
| `index.html` | Landing page for the project |
| `course/` | **The course (current build).** `content/course.js` holds all the story text; `js/engine.js` runs it; `css/course.css` holds the layout and tokens; `css/signpost.css` holds the look |
| `the-freeze.html` | Early prototype of one decision (before the design phase) |
| `src/the-freeze.template.html` | The editable source for The Freeze (story text is in the `SCENARIO` block near the top) |
| `assets/` | Character art (Open Peeps) and icons (Lucide) |
| `build.sh` | Combines the template and assets into `the-freeze.html` |
| `ASSET-SOURCES.md` | Where the art comes from, licenses, and other free sources |

## Editing a scenario

1. Change the text in `src/the-freeze.template.html`.
2. Run `bash build.sh` to rebuild `the-freeze.html`.
3. Commit and push. GitHub Pages updates in a minute or two.

## Credits

- Course character art: illustrations generated with Google Gemini from original prompts.
- Prototype characters: [Open Peeps](https://openpeeps.com) by Pablo Stanley, CC0, generated with [DiceBear](https://www.dicebear.com).
- Icons: [Lucide](https://lucide.dev), ISC License.
