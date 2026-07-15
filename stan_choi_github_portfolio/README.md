# Stan Choi Portfolio

GitHub-ready static portfolio package.

## Structure
- `index.html` — main site
- `assets/css/styles.css` — styles
- `assets/js/main.js` — interactions
- `assets/images/` — images previously embedded inside the HTML

Existing Webflow-hosted portfolio images remain linked through their CDN URLs, which keeps this repository lightweight. You can later download those files into `assets/images/` and replace the URLs with relative paths.

## Publish with GitHub Pages
1. Create a GitHub repository.
2. Upload the contents of this folder to the repository root.
3. Open **Settings → Pages**.
4. Select **Deploy from a branch**.
5. Choose `main` and `/root`, then save.

## Local preview
Open `index.html` in a browser, or run:

```bash
python3 -m http.server 8000
```
