# Free art and media sources for the Deaf-access training

Checked November 13, 2026. Licenses change, so check each source again before you sell anything.

## Used in "Connected, Not Communicating" (course/)

| What | Source | Notes |
|---|---|---|
| Sharai's faces, Moses, interpreters, Sharai's camera views | Illustrations generated with Google Gemini from original prompts, then cropped and compressed | AI-generated |
| Sharai signing on the cover (`course/assets/video/cover-sharai.mp4`) | Signed by the Deaf designer on video, then animated as Sharai with Claude | Original work. The signing comes from a real signer |
| Fallback characters inside the drawn tablet | Open Peeps (CC0), below | Shown only where a course picture doesn't exist yet |
| ASL sign HELP icon (`asl-help.svg`) | Traced from a photo of the designer's own hands | Original work, no credit needed |
| Icons | Lucide (ISC), below | |
| Fonts | Besley and Atkinson Hyperlegible, via Google Fonts | SIL Open Font License |

## Used in "The Freeze"

| What | Source | License | Credit needed? |
|---|---|---|---|
| Characters (Sharai, Dr. Patel, tech, interpreter) | [Open Peeps](https://openpeeps.com) by Pablo Stanley, generated with [DiceBear](https://www.dicebear.com/styles/open-peeps/) | CC0 (public domain) | No, but it's credited anyway |
| Icons (frozen wifi, clock, check marks) | [Lucide](https://lucide.dev) | ISC (MIT-style) | Keep the license note in the code (already there) |

Why Open Peeps instead of Humaaans: Open Peeps has **emotion faces** (calm, concerned, frustrated, smiling) and **medical masks**, the same things the Rise scenario block's characters do. It's also clearly CC0. Each character is one SVG in `assets/peeps/`. To add an emotion or a new person, ask Claude to get another one from DiceBear.

## Other good free sources

**People and scenes**
- **Humaaans**: Pablo Stanley's other library, with full-body standing and sitting people. Sources disagree on the license: [the Gumroad page](https://pablostanley.gumroad.com/l/humaaans) says CC0, but the [GitHub mirror](https://github.com/Calinou/humaaans) says CC BY 4.0. Credit "Humaaans by Pablo Stanley" to be safe. Good for wider scenes like a waiting room or front desk.
- **Open Doodles**: also by Pablo Stanley, CC0, loose hand-drawn scenes.
- **Open Peeps full bodies**: the [opeepsfun/open-peeps](https://github.com/opeepsfun/open-peeps) repo has standing poses including `Doc` and `DocStethoscope` (a doctor in a white coat). Claude can combine those into full-body characters if the heads-only look starts to feel thin.

**Emoji-style art**
- **Microsoft Fluent Emoji** ([github.com/microsoft/fluentui-emoji](https://github.com/microsoft/fluentui-emoji)), MIT license. It includes **Person deaf / Woman deaf / Man deaf**, **Ear with hearing aid**, **Health worker**, **Hospital**, **Hourglass** and hand gestures, in 3D, color and flat styles with skin tones. Good for job aids, a course cover or reaction badges.

**Icons**
- **Lucide** (used here), **Phosphor**, **Heroicons**, **Tabler**: all MIT or ISC. "React icons" is a wrapper around sets like these. Rise's Code block can't run React, so I copy the icon's SVG straight into the page instead. The result looks the same.

**Accessibility symbols**
- [Graphic Artists Guild Disability Access Symbols](https://graphicartistsguild.org/downloadable-disability-access-symbols): the standard "Sign Language Interpreted" and "Assistive Listening" symbols. They're free to download, but I couldn't find written commercial-use terms, so email the Guild before putting them in a product you sell.

## ASL images and video: the honest picture

There's **no good free and commercially reusable library of ASL sign images or video**. What I found:

| Source | What it is | Can you use it in a paid product? |
|---|---|---|
| [ASL-LEX](https://asl-lex.org) | Research database of about 2,700 signs, with videos | Site is CC BY-**NC** (no commercial use). The videos need the authors' permission |
| [ASL Signbank](https://aslsignbank.haskins.yale.edu) | Yale/Haskins sign database | CC BY-**NC**-SA, so no |
| [Lifeprint / ASLU](https://www.lifeprint.com) | Dr. Bill Vicars' huge dictionary | Copyrighted. Ask for permission |
| Handspeak | Dictionary | Copyrighted, personal non-commercial use only |
| [Internet Archive: CATS collection](https://archive.org/details/creativecommonsASL2) | Some ASL clips marked public domain | Maybe. Check each clip |

**My recommendation: film your own ASL.** You're Deaf and you know Deaf signers and interpreters. Your own clips of "wait," "yes," "no," "do you understand," "ID," "insurance card" and "sit" are:
- yours, with no license risk,
- more authentic than anything stock,
- the kind of asset a competitor can't fake (first-person Deaf content).

A phone, a plain wall and window light are enough. Claude can then build the sign practice interaction, the basic-signs poster and captioned testimony clips around your videos.

## AI-generated images

Tip: have Claude write the prompt, then generate in Gemini or ChatGPT (free plans). A doctor's office background behind the characters would be a good first one.
