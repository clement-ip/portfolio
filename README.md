# Portfolio
My Personal Website, built in React.


## Installation Instructions

1. Clone this repository.
2. Copy `.env.example` to `.env` and fill in the values.
3. Run `npm install && npm start`


## Editing Content

| Section | File |
|---|---|
| About Me | `src/components/About/About.md` (Markdown) |
| Resumé | `src/components/Resume/Resume.json` |
| Skills | `src/components/Resume/Skills.json` |
| Projects | `src/components/Projects/Projects.json` |

In `About.md`, leave a blank line between paragraphs. Use `**bold**`, `*italic*`, `[text](https://link)`, `- ` for bullets and `### ` for headings.


## Deployment

Every push to `main` builds the site and publishes it to `gh-pages` through GitHub Actions (`.github/workflows/deploy.yml`). The `REACT_APP_*` values come from the repository variables under **Settings > Secrets and variables > Actions > Variables**.

To deploy by hand instead, run `npm run deploy` with a complete `.env`.


## Technical Notes
- All components are created using Functional Components and/or React Hooks (ie. there are no Class Components in the code).
- Contact form backend is hosted via **Formspree**. More information can be found [here](https://formspree.io/).
- For generic React installation notes, please refer to `ReactDocumentation.md`
