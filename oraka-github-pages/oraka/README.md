# ORAKA — GitHub Pages website

A responsive, monochrome gaming-community landing page built with plain HTML, CSS and JavaScript.

## Files

- `index.html` — page structure and modals
- `styles.css` — responsive black-and-white styling
- `script.js` — sample content, navigation, leaderboard rendering and demo account interactions

## Publish free with GitHub Pages

1. Sign in to [GitHub](https://github.com/).
2. Create a **Public** repository named `oraka` (or another name you prefer).
3. Upload `index.html`, `styles.css`, `script.js`, and `README.md` to the repository root. Do not upload the ZIP itself as the only file.
4. Open the repository's **Settings → Pages**.
5. Under **Build and deployment**, choose **Deploy from a branch**.
6. Choose branch **main** and folder **/(root)**, then click **Save**.
7. Wait a few minutes. Your site should be available at `https://YOUR-USERNAME.github.io/oraka/`.

If your repository is named `YOUR-USERNAME.github.io`, the address is instead `https://YOUR-USERNAME.github.io/`.

## Customize the website

Open `script.js` and edit the arrays near the top:

- `games` — game names, descriptions and destination URLs
- `players` — sample leaderboard entries
- `updates` — news and announcements
- `staff` — staff names, roles and descriptions

Replace placeholder names and sample entries with information you are allowed to publish. The first game link is set to the Larp Yard URL supplied for the project; update it if needed.

## Important security and functionality notes

This is a **static frontend demo**. The register/sign-in interaction stores demo usernames and passwords in the browser's `localStorage`. It is not secure authentication, does not sync between devices, and can be cleared by the visitor. Do not use real passwords or sensitive information.

The leaderboard is sample data, not live Rokori data. GitHub Pages cannot securely run a database or private server code. To add real accounts, cross-device profiles, moderation, or live game statistics, connect a trusted backend (for example, Supabase or Firebase) and keep privileged keys on the server. Never put private API keys or secrets in this public repository.

The site uses Google Fonts when internet access is available and falls back to system fonts if not.
