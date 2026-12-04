# reuse-website
# RE:USE — Give Things a Second Life

A responsive front-end prototype for a community second-hand exchange marketplace.

## Features
- Responsive landing page and product marketplace
- Search and category filters
- Demo item listing form
- Local browser storage for newly listed items
- Exchange / purchase interaction messages

## Run locally
Open `index.html` in a browser. No build tools are required.

## Publish with GitHub Pages
1. Sign in to GitHub and create a **public** repository, for example `reuse-marketplace`.
2. Upload `index.html`, `style.css`, `script.js`, and `README.md` to the repository's root folder.
3. Open the repository's **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select branch **main** and folder **/(root)**, then click **Save**.
6. Wait for GitHub Pages to publish. Your site URL will look like:
   `https://YOUR-USERNAME.github.io/reuse-marketplace/`

## Important prototype note
This version is a static front-end demo. New listings are stored only in the visitor's browser using `localStorage`; they are not shared with other visitors. Real accounts, shared listings, messaging, moderation, and payments require a backend/database and appropriate security controls.
