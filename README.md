# Personal OS website

The bilingual public site is served from `docs/` on the `main` branch through GitHub Pages. The English pages are at the site root and Russian pages are under `/ru/` within the project site.

- [Home](https://darkrs.github.io/PersonalOS-Website/)
- [Privacy policy](https://darkrs.github.io/PersonalOS-Website/privacy/)
- [Contact](https://darkrs.github.io/PersonalOS-Website/contact/)

## Editing

Edit copy in `src/en.mjs` and `src/ru.mjs`, layout in `src/build.mjs`, or styles in `docs/assets/site.css`. Run `node src/build.mjs` with Node.js 20 or newer. Commit the rebuilt HTML with the source changes. The site has no runtime JavaScript or build step on GitHub Pages.

If the site moves to a custom domain, set `PERSONAL_OS_SITE_URL` to the new public base URL before rebuilding so the canonical and language alternate URLs follow the site. Update the public links in this README and in Google Auth Platform.

Use synthetic examples on the site. Sync the privacy policy in both languages when changes affect access to, storage of, or sharing of Google user data.
