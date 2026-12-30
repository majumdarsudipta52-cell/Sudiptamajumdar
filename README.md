# Growth Studio — VS Code Portfolio

Your refined HTML portfolio is packaged as a Vite project. The design and existing interactions are retained, with simple named folders for replacing your own media.

## 1. Run locally

Requirements: Node.js 20+ and VS Code.

1. Extract this ZIP.
2. Open the `growth-studio-portfolio-vscode` folder in VS Code.
3. Select **Terminal → New Terminal**.
4. Run:

   ```bash
   npm install
   npm run dev
   ```

5. Open the local address shown in the terminal (normally `http://localhost:5173`).

Keep the terminal running while previewing. Save code changes to refresh the browser.

## 2. Replace your photos and videos — no JavaScript editing needed

Open the `assets` folder in VS Code Explorer.

### Your hero portrait
Replace:

`assets/images/profile.jpg`

with your own photo. Keep the exact filename `profile.jpg`.

### Team portraits
Replace these files:

- `assets/images/team/team-01.jpg`
- `assets/images/team/team-02.jpg`
- `assets/images/team/team-03.jpg`
- `assets/images/team/team-04.jpg`

### Video thumbnails
Replace:

- `assets/images/thumbnails/project-01.jpg`
- ...
- `assets/images/thumbnails/project-06.jpg`

Use vertical 9:16 thumbnails.

### Actual videos
Replace:

- `assets/videos/project-01.mp4`
- ...
- `assets/videos/project-06.mp4`

Use MP4 files. Keep the exact filenames. The video player will use these local files.

**Important:** The ZIP includes folder instructions, not copyrighted/stock demo media. Add your own actual JPG and MP4 files before publishing. Until you add them, the site will show its portrait placeholder or blank video slots.

If you want more than six videos, use the website's Manage Videos panel or add more entries in `PORTFOLIO_MEDIA.videos` in `index.html`. The panel's edits are saved only in that browser's local storage; changing defaults in the source code is the reliable way to publish content for all visitors.

## 3. Update your name and contact details

Click **Customize** on the website for browser-local changes, or edit the `DEFAULT_CONFIG` section in `index.html` for permanent published changes. Update the placeholder brand name, email, WhatsApp, social links, statistics, team names and descriptions.

The contact form requires a real endpoint. Configure the form endpoint in the website's Customize panel (for example, a Formspree endpoint). Do not put private API keys in frontend code.

## 4. Build for production

```bash
npm run build
npm run preview
```

Vite creates the production website in `dist/`.

## 5. Publish with GitHub Pages

1. Create an empty repository on GitHub.
2. In VS Code terminal, run these commands from the project folder (replace the URL with your repository URL):

   ```bash
   git init
   git add .
   git commit -m "Add Growth Studio portfolio"
   git branch -M main
   git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPOSITORY.git
   git push -u origin main
   ```

3. In GitHub, open **Settings → Pages**.
4. Set the source to **GitHub Actions**.
5. Open the **Actions** tab and wait for **Deploy Growth Studio portfolio to GitHub Pages** to complete.
6. Find the live URL under **Settings → Pages**.

Every new push to `main` automatically rebuilds and republishes the site.

## Notes

- The original page uses Tailwind CDN, Google Fonts and Lucide CDN, so the browser needs internet access for those resources.
- GitHub Pages is static hosting. A backend/form service is needed to receive contact form submissions.
- The website's Customize panel uses browser local storage. Its edits do not sync across devices or automatically change the source files.
- Keep video file sizes reasonable and consider a video hosting service/CDN for very large reels.
