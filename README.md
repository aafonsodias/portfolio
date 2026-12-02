# Afonso Dias — Portfolio

**Live:** https://aafonsodias.github.io/portfolio/ — repo: https://github.com/aafonsodias/portfolio

A single-page portfolio site for an independent developer. Dark, elegant,
responsive, and self-contained: plain HTML + CSS + a few lines of vanilla JS,
with no frameworks, no external fonts and no CDNs. Local images only, plus one
deliberate exception: the footer visit counter (`hits.sh`).

## What's in this folder

| File | Purpose |
| --- | --- |
| `index.html` | Page structure and all the copy (text). |
| `styles.css` | All styling — colors, layout, badges, animations. |
| `ko-fi-content.md` | Ready-to-paste Ko-fi copy (bio + posts). Not used by the site. |
| `README.md` | This file. |

## Requirements

- **Nothing to install to view the site:** double-click `index.html` and it opens in a browser.
- **To publish on GitHub Pages** you need a free [GitHub](https://github.com) account and [git](https://git-scm.com) installed (check with `git --version`).

---

## Part 1 — Deploy to GitHub Pages

*You only need to do this once.*

### Step 1: Create a repository

**Option A — via the website (easiest)**

1. Log in at github.com.
2. Click the **+** in the top-right corner → **New repository**.
3. Repository name: `portfolio` (or anything you like).
4. Visibility: **Public** (required for free Pages).
5. Do **not** tick "Add a README" — you already have one. Click **Create repository**.

**Option B — via the command line**

```bash
mkdir portfolio
cd portfolio
git init
```

### Step 2: Copy the files in

Put `index.html`, `styles.css`, and this `README.md` in the repository folder.
(`ko-fi-content.md` is optional — include it or leave it out; it isn't used by
the site.)

### Step 3: Commit and push

```bash
# inside the folder that contains index.html:
git init                      # only if not done yet
git add index.html styles.css README.md
git commit -m "Initial commit: portfolio site"
git branch -M main            # rename the default branch to main
git remote add origin https://github.com/<your-username>/portfolio.git
git push -u origin main
```

Replace `<your-username>` with your GitHub username. When prompted to
authenticate, use a Personal Access Token or the GitHub CLI (`gh auth login`).
If you used Option A above, skip the `git remote add` line and clone the
repository instead:

```bash
git clone https://github.com/<your-username>/portfolio.git
```

…then copy the files into the cloned folder and run `git add`, `git commit`,
and `git push` from there.

### Step 4: Enable GitHub Pages

1. Open the repository on github.com.
2. Go to **Settings → Pages** (left sidebar).
3. Under **Build and deployment → Source**, choose **Deploy from a branch**.
4. Branch: **main**, folder: **/ (root)**. Click **Save**.
5. Wait about a minute, then visit:

   `https://<your-username>.github.io/portfolio/`

> **Tip:** if you name the repository `<your-username>.github.io` instead of
> `portfolio`, the site is served directly at `https://<your-username>.github.io/`
> (no `/portfolio/` suffix), and Pages turns on automatically — you can skip
> step 4's source settings.

### Step 5: Update it later

Edit the files locally, then:

```bash
git add -A
git commit -m "Update <what changed>"
git push
```

Changes go live in about a minute. If you don't see them, do a hard refresh
(Ctrl+Shift+R) — browsers cache aggressively.

---

## Part 2 — Customize the copy

Open `index.html` in any text editor and search for **`EDIT ME`** — every spot
that needs your attention is marked with that comment. The main ones:

| Edit | Where | Notes |
| --- | --- | --- |
| Your name / page title | `<title>`, hero `<h1>`, nav brand | Currently "Afonso Dias". |
| Tagline / bio | Hero `<p class="hero-tagline">` | Keep it to one or two sentences. |
| Location line | Hero `<p class="hero-kicker">` | Currently "Lisbon, Portugal". |
| Project descriptions | Each `<p class="card-desc">` | Written from the real products; edit freely. |
| Project links | Each card's `href="#"` | Replace with the real page when it exists. |
| Status badges | Each card's badge text + `data-status` attribute | The attribute controls the badge color. |
| Ko-fi URL | Contact section | Already real: `https://ko-fi.com/aafonsodias`. |
| GitHub URL | Contact section | Already real: `https://github.com/aafonsodias`. |
| Email | Contact section | Already real: `aafonsodias@gmail.com`. |
| Portrait | Hero + About section | Replace `assets/portrait.jpg` (square, ~1000 px). |
| Visit counter | `<footer>` | `hits.sh` badge; change the slug to your own, or delete the `<img class="visits">` tag to remove it. |
| Footer year / name | `<footer>` | Currently "© 2026 Afonso Dias". |
| Theme colors | `styles.css` → `:root` variables | Accent, background, badge colors. |

### Adding a project

Copy one full `<a class="card">...</a>` block, paste it inside the projects
grid, and change:

- the title (`<h3 class="card-title">`),
- the description (`<p class="card-desc">`),
- the badge text and its `data-status` attribute,
- the `data-project` attribute (a short unique id),
- the `href` (keep `#` until a real page exists).

Valid `data-status` values (colors are automatic): `active`, `development`,
`in-use`, `prototype`, `archived`.

### Rules that keep the site dependency-free

- Local images only (portrait, screenshots and icons in `assets/`), no external
  fonts, no CDN `<link>`/`<script>` tags, no analytics or trackers.
- One deliberate exception: the visit-counter badge in the footer loads a tiny
  SVG from `hits.sh`. Remove that single `<img class="visits">` tag if you want
  literally zero external requests.
- System fonts are used on purpose; every visitor's device has them.
- The small fade-in animation is optional enhancement; the site is fully
  readable with JavaScript disabled.

---

## Part 3 — Install it as an app (Windows taskbar icon)

A browser window always shows the browser's icon on the taskbar, so the way to
get your own gold "A" icon is to install the site as a **web app** (PWA).

It is already installed and pinned on this machine, from the live URL
`https://aafonsodias.github.io/portfolio/` — no local server needed any more.

To install it on another machine (or after a Chrome reset):

1. Open https://aafonsodias.github.io/portfolio/ in Chrome.
2. Click **Install** in the address bar (or the **Install app** button on the
   page, or ⋮ → *Cast, save and share* → *Install page as app*).
3. Right-click the new taskbar button → **Pin to taskbar**.

Result: its own taskbar button with the gold "A" icon, a clean app window, and
no tabs — even while it is running.

### Local preview (optional, no install)

```
python -m http.server 8099 --directory .
```

then open `http://127.0.0.1:8099/`. Editing files here does **not** update the
live site until you commit and push.

---

## Troubleshooting

| Symptom | Fix |
| --- | --- |
| GitHub Pages shows 404 | Pages not enabled, or wrong branch/folder in Settings → Pages. |
| Works locally, blank online | The file must be named exactly `index.html` (lowercase) at the repo root. |
| Updates not visible | Hard refresh (Ctrl+Shift+R); Pages can take a minute to redeploy. |
| Email link doesn't open | The address is a placeholder — replace it in `index.html`. |
| Local app page won't load | The local server isn't running: double-click the startup `.vbs` or run `python C:\Users\maqui\AppData\Local\Portfolio\serve.py`. |
| No "Install" button in Chrome | Reload the page once (the service worker needs one visit to register). |
