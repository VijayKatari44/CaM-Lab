# Publishing and updating the website on GitHub Pages

## First time (about 10 minutes)

1. Sign in at https://github.com (account: VijayKatari44).
2. Click **+** (top right) → **New repository**.
   - Repository name: `cam-lab`
   - Visibility: **Public** (free GitHub Pages needs a public repository)
   - Leave "Add a README" unticked → **Create repository**.
3. On the new empty repository page, click **uploading an existing file**.
4. Open the `simple_site` folder in File Explorer, press **Ctrl + A** to select everything inside it
   (all files and the `images` and `downloads` folders), and drag it into the browser window.
   - Upload the *contents* of `simple_site`, not the folder itself, so `index.html` is at the top level.
   - Wait until every file is listed, then click **Commit changes**.
5. Go to **Settings** → **Pages** (left menu).
   - Source: **Deploy from a branch**
   - Branch: **main**, folder **/(root)** → **Save**.
6. Wait 1–2 minutes and refresh the Pages screen. The address appears at the top:
   **https://vijaykatari44.github.io/cam-lab/**
7. Open the address and check every page. Send one test message from the Contact page:
   FormSubmit will email basudev@civil.iitb.ac.in once to confirm — ask Prof. Biswal to click the link.
8. Send the address to the department so they can replace the old link.

## Updating later

- **Change text** (members, papers, news, dates): in the repository, open `content.js` (or `publications.js`),
  click the **pencil** icon, edit, then **Commit changes**.
- **Add or replace photos**: open the right folder (e.g. `images` or `images/grouplife`) →
  **Add file** → **Upload files** → drag the photos in → **Commit changes**.
  A file with the same name replaces the old one.
- **Remove a file**: open it → **⋯** menu → **Delete file** → **Commit changes**.
- The live site updates in 1–2 minutes. Press **Ctrl + F5** to see the change.
- Remember to change `lastUpdated:` in `content.js`.

Keep the copy on your computer the same as GitHub: make each change in both places,
or edit only on GitHub and download the repository (**Code** → **Download ZIP**) when you need a local copy.
