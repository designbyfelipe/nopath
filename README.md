# NoPath — Landing page

Static bilingual (EN/PT) one-page website for NoPath, a four-piece band from Lisbon, Portugal.

## Run locally

Open `index.html` in a browser, or run a local server from this directory:

```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

## Deploy to GitHub Pages

1. Create a repository and upload the contents of this folder.
2. In GitHub, open **Settings → Pages**.
3. Select **Deploy from a branch**, choose `main` and `/ (root)`.
4. Save. GitHub Pages will publish the site.

## Content to connect before launch

- Add the official Spotify / Bandcamp / streaming links for **Damned Saints**.
- Add the YouTube or Vimeo URL for **BLIND**.
- Add the direct URLs for the three live videos.
- Confirm whether the live poster archive should retain all five flyers shown in the press kit.
- Confirm current booking details and whether the WhatsApp number is still the preferred contact.

## Structure

- `index.html` — content and page structure
- `styles.css` — responsive visual system
- `script.js` — language toggle and mobile navigation
- `assets/` — logo and artwork extracted from the supplied press kit

The biography and member credits are based on the press kit supplied for this project. Streaming and video destinations are not guessed; they are listed as launch tasks in this README.
