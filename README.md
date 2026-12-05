# BusyBar: phone version (free, no server)

This version runs entirely on your phone and calls Apify directly. Hosting is free on GitHub Pages, and it never sleeps.

## Set it up (about 10 minutes)

**1. Create a free GitHub account** at github.com, if you don't have one.

**2. Make a repository**
- Click **+ → New repository**.
- Name: `busybar`
- Set it to **Public**. Free GitHub Pages needs a public repo. Your token is NOT in these files, so nothing private is exposed.
- Click **Create repository**.

**3. Upload the files**
- Click **uploading an existing file**.
- Drag in all 8 files from this folder: `index.html`, `manifest.webmanifest`, `sw.js`, the 3 `icon-*.png` files, `icon.svg` and this `README.md`.
- Click **Commit changes**.

**4. Turn on GitHub Pages**
- Go to **Settings → Pages**.
- Under **Source**, choose **Deploy from a branch**. Branch: `main`, folder: `/ (root)`. Click **Save**.
- After about 1 minute your link appears: `https://YOUR-USERNAME.github.io/busybar/`

**5. Install it on your Android phone**
- Open that link in **Chrome**.
- Paste your Apify token when the app asks (Apify → Settings → API & Integrations), then tap **Save & connect**.
- Tap **Allow** for location.
- Tap **⋮ → Add to Home screen → Install**.

## Good to know

- **Your token** is saved only in Chrome on your phone. To change or remove it, tap the gear icon in the app. If you clear Chrome's site data, you'll just paste it again.
- **Cost on Apify:** about $0.003 per place, so a neighborhood (up to 40 places) is about 10–13¢. Readings are reused for 10 minutes, so reopening the app doesn't charge you again.
- **Favorites** are saved on the phone and refresh with Google's live reading every time you open the app.
- **Updating the app later:** upload the new files to the same repository. Your phone picks them up the next time you open the app.
