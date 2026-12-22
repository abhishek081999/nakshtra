# Nakshatra class notes

A static app with the full class notes for all 27 nakshatras and Abhijit, plus notes on balancing planets, nakshatra trees, Navtara and fragrances. Plain HTML, CSS and JavaScript; nothing to install.

## Put it online free with GitHub Pages

1. Create a new public repository on GitHub.
2. Upload everything in this folder, keeping the folders as they are.
3. In the repository, open Settings, then Pages. Under "Branch" pick `main` and `/ (root)`, then Save.
4. After a minute the site is live at `https://YOUR-NAME.github.io/REPOSITORY/`.

## Change or replace a note

Edit the matching file in `notes/` (for example `notes/rohini.md`) and upload it. The site reads these files directly, so nothing else needs to change.

Opening `index.html` by double-click uses a bundled copy instead. To refresh that copy after an edit:

    node tools/bundle.mjs

To check that every word of every note is displayed:

    node tools/check.mjs

The name, deity, symbol and core sequence at the top of each page are in `js/data.js`. To add a new general note, copy an entry in `GUIDES` there and put its text in `notes/`.
