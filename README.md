# Deaf Access Training

Scenario-based elearning for healthcare staff on communicating with Deaf patients. Learners make choices and see the consequences. Work in progress.

**Live site:** published with GitHub Pages (link in the repo's About panel).

## What's here

| File | What it is |
|---|---|
| `index.html` | Landing page for the project |
| `the-freeze.html` | Decision 1: The Freeze. A self-contained scenario you can open in a browser or paste into a Rise Code block |
| `src/the-freeze.template.html` | The editable source for The Freeze (story text is in the `SCENARIO` block near the top) |
| `assets/` | Character art (Open Peeps) and icons (Lucide) |
| `build.sh` | Combines the template and assets into `the-freeze.html` |
| `ASSET-SOURCES.md` | Where the art comes from, licenses, and other free sources |

## Editing a scenario

1. Change the text in `src/the-freeze.template.html`.
2. Run `bash build.sh` to rebuild `the-freeze.html`.
3. Commit and push. GitHub Pages updates in a minute or two.

## Credits

- Characters: [Open Peeps](https://openpeeps.com) by Pablo Stanley, CC0, generated with [DiceBear](https://www.dicebear.com).
- Icons: [Lucide](https://lucide.dev), ISC License.
