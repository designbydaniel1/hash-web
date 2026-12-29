# Hashevaynu Web App

Responsive, zero-build web app version of the Hashevaynu Android/iOS app.

## Features
- **5 Tabs**: Shiurim, Daf Yomi (with Masechta Map), Series, Saved, and More
- **Audio Player**: Persistent mini-player, expandable full player, `-15s` / `+30s`, speed control (`0.75×`–`2×`), sleep timer, autoplay, and lock-screen MediaSession controls
- **Daf Yomi Reader**: Live Sefaria Talmud text viewer (William Davidson vocalized Aramaic) and printed daf PDF links from `shas.org`
- **Local Library**: Bookmarks, in-progress positions, completion tracking, listening history, and personal notes saved in `localStorage`
- **Live Data**: Loads instantly from the bundled `data/playlists.json` snapshot and refreshes in the background from `designbydaniel1/hashevaynu-data`

## Run Locally
```bash
python3 -m http.server 8080
```
Then open `http://localhost:8080`.

## Deploy to GitHub Pages
1. Create a new public repo on GitHub (e.g., `hashevaynu-web`).
2. Push this `web/` directory as the root of the repo (`main` branch).
3. In the repo: **Settings → Pages → Build and deployment → Deploy from a branch → `main` / `/ (root)`**.
4. Your live site will be available at `https://<username>.github.io/<repo-name>/`.
