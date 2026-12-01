# Heart of the Program: Virtual Exhibit (React)

A responsive, single-page React exhibit for **Heart of the Program**, an alumni-led oral-history and documentary initiative preserving the history and experiences of the University of Oklahoma's engineering diversity programs.

## Tech stack

- React
- Vite
- CSS
- Native HTML disclosure elements for expandable content
- Web Crypto (password-locked Generations tab)

## Run locally

Requires Node.js and npm.

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (usually `http://localhost:5173`).

To create a production build:

```bash
npm run build
npm run preview
```

## Project structure

```text
heart-of-the-program-react/
├── index.html
├── package.json
├── README.md
├── .gitignore                  # must include private/
├── private/                    # never commit
│   └── chapters.json           # editable text of the locked chapters
├── public/
│   └── how-to-get-involved.pdf
├── scripts/
│   └── lock-chapters.mjs       # encrypts the chapters
└── src/
    ├── App.jsx
    ├── main.jsx
    ├── styles.css
    ├── locked-chapters.json    # encrypted output, safe to commit
    └── assets/
        ├── diversity-inclusion-office.jpg
        ├── engineering-broader-impacts.png
        ├── heart-of-the-program-logo.png
        ├── heart-of-the-program-horizontal-logo.png
        ├── living-archive-labs-logo.jpg
        ├── minority-engineering-program.png
        └── multicultural-engineering-program.jpg
```

## Applying the launch update

1. Replace `src/App.jsx` and `src/styles.css`, and add `src/locked-chapters.json`.
2. Add `scripts/lock-chapters.mjs` and the `private/` folder.
3. **Before committing**, add `private/` to `.gitignore`.
4. Put the project guide in `public/how-to-get-involved.pdf`.
5. Run the site locally and check it, then deploy.

## Page layout

The exhibit is one page with two tabs.

- **The exhibit:** story, history, community voices, artifact archive, project timeline, support, and get involved.
- **Generations (locked, in progress):** the four chapters, for leadership preview.

## Links and giving

All are set near the top of `src/App.jsx`:

- `ARTIFACT_ARCHIVE_URL`: the shared artifact archive.
- `GET_INVOLVED_PDF`: currently `/heart-of-the-program-virtual-exhibit/how-to-get-involved.pdf`. The first part must match the `base` setting in your Vite config. If the site is served from the root, use `/how-to-get-involved.pdf`.
- `DONATE_URL`: empty for now, so the button reads "Online giving opens soon." Paste a PayPal or other giving link between the quotes to switch it on.
- `LINKS`: Linktree, Instagram, Discord, LinkedIn group, Facebook group, and volunteer interest form.

Other content is also in `src/App.jsx`: `history`, `voices`, `metrics` (as of September 2026), `giving`, `roadmap`, `asks`, and `teams`.

## Exhibit chapters

1. Minority Engineering Program
2. Multicultural Engineering Program
3. Diversity & Inclusion Office
4. Engineering Broader Impacts

Chapter text lives in `private/chapters.json`, not in `src/App.jsx`. Images are matched to chapters by `id` in `chapterImages` in `src/App.jsx`.

To edit a chapter or change the team password, run this from the project folder, then commit `src/locked-chapters.json`:

```bash
node scripts/lock-chapters.mjs
```

The password must be at least 16 characters and is visible as you type it. Do not write it in this repository. Keep a copy of `private/chapters.json` somewhere private that the team can reach, since it is not in version control.

### What the lock does and does not do

- Chapter **text** is encrypted and cannot be read from the published site without the password. Some of the same facts also appear in the public history section.
- Chapter **photos**, program names, and everything else on the site are public.
- It is one shared password, not individual accounts. Anyone who has it can read and pass it on. Individual logins would need a hosting or authentication service.
- Unlocking works on `localhost` or an `https` address, not plain `http`.

## Before publishing

- [ ] Verify formal program and office names, date ranges, and historical transitions, including the date of the change to "Multicultural" and how Engineering Broader Impacts relates to the earlier program.
- [ ] Add the approved `how-to-get-involved.pdf` to `public/`. Check its "What we need from DABEBI" wording first.
- [ ] Confirm that everything in the artifact archive is meant to be public.
- [ ] Confirm who receives gifts and their tax status, then set `DONATE_URL`.
- [ ] Check that there is a working way to nominate someone, send media, and join the newsletter.
- [ ] Confirm the release year (2030 here; the info session deck says 2029).
- [ ] Add image creators, dates, source information, and archival credits wherever known.
- [ ] Confirm permissions and privacy considerations for photographs, quotations, and stories.
- [ ] Have leadership approve the published quotes and the account of the program redesign.
- [ ] Add reviewed and approved oral-history excerpts and attribution.
- [ ] Test keyboard navigation, screen readers, mobile layouts, and reduced-motion settings.

## Sources

- [OU Daily, Dec. 8, 2023](https://www.oudaily.com/news/ou-college-of-engineering-diversity-and-inclusion-program/article_c0a7fe28-95ef-11ee-bf5d-1b978bb7b25a.html): founding in 1980, name history, three pillars, Lopez quote
- [Sooner Magazine, Fall 2015](https://soonermag.oufoundation.org/stories/sooner-nation): Morales and Brigueda quotes, 2015 figures
- [Elizabeth Cook's welcome letter, July 27, 2009](https://ouccoe100.blogspot.com/2009/07/welcome-from-elizabeth-cook-diversity.html): 2009 figures, Wayne Steen
- Shehab, Murphy & Foor, *Journal of Women and Minorities in Science and Engineering* 18(3), 235–253 (2012): the redesign, mission statement, anonymous student quote
- Gallogly College of Engineering recruitment booklet, January 2017: services and program description
- [OU Engineering Broader Impacts](https://ou.edu/coe/student-life/impacts) (updated Nov. 16, 2026): current programs
- Project guide (September 2026): vision, metrics, roadmap, requests for help
- Volunteer info session deck: teams and commitment

## Editorial approach

The exhibit distinguishes documented facts from recollections and leaves unverified chronology open for confirmation. The current community voices are quoted from published articles and research, not from project oral histories. Oral-history quotations should be reviewed, attributed, and approved for public use. Do not publish sensitive material or identifying details without appropriate permission.

## Design references

- [Three Black Wall Streets](https://www.threeblackwallstreets.com/)
- [¡Presente! A Latino History of the United States](https://latino.si.edu/exposiciones/presente)

The exhibit draws inspiration from their approaches to community history, thematic exploration, archival imagery, and first-person storytelling without reproducing their content or designs.

## Project partnership

Living Archive Labs is acknowledged as a project partner, supporting creative technology and digital storytelling for the exhibit. The footer links to [Living Archive Labs](https://www.livingarchivelabs.com/).

## Credits

Heart of the Program is an alumni-led community history initiative. Image credits and full archival provenance should be added as details are confirmed. The supplied Heart of the Program logo files are included in `src/assets/`.
