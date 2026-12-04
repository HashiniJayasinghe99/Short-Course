# GitHub + Firebase Short Course

Two beginner courses, one session each.

- **Course 1:** GitHub basics + GitHub Pages (`github.html`)
- **Course 2:** Firebase (`firebase.html`)
- **Main page:** `index.html`

## Files

| File | Purpose |
| --- | --- |
| `index.html` | Short course home page with both courses |
| `github.html` | Course 1 pages |
| `firebase.html` | Course 2 pages |
| `assets/style.css`, `assets/course.js` | Shared design and course engine |
| `.github/workflows/deploy.yml` | Auto deploy to GitHub Pages on every push to `main` |
| `.nojekyll` | Tells GitHub Pages to serve the files as they are |

## Deploy on GitHub Pages

1. Create a new empty repo on GitHub (do not add a README).
2. In this folder, run:

```bash
git init
git add .
git commit -m "Add short course"
git branch -M main
git remote add origin https://github.com/YOUR-NAME/YOUR-REPO.git
git push -u origin main
```

3. On GitHub, open **Settings → Pages**. Under **Source**, choose **GitHub Actions**.
4. Open the **Actions** tab. When the run turns green, your site is live at
   `https://YOUR-NAME.github.io/YOUR-REPO/`

### The simple way (no Actions)

In **Settings → Pages**, set **Source** to **Deploy from a branch**, pick `main` and `/ (root)`, then save. You can delete the `.github` folder in this case.

## Optional: host on Firebase instead

```bash
npm install -g firebase-tools
firebase login
firebase init hosting     # public directory: .   single-page app: No
firebase deploy --only hosting
```
