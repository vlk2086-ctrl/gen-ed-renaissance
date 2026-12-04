# General Education Renaissance — toolkit site

A static site (plain HTML/CSS/JS — no build step, no `npm install` required). That's
why it looks different from your other repos: there's no `package.json`, no framework,
nothing to compile. You can open `index.html` directly in a browser right now and it
works.

```
gen-ed-renaissance/
├── index.html             landing page
├── skills.html            the seven skill profiles, index page
├── critical-thinking.html         one page per skill profile —
├── curiosity.html                 working definition, learning
├── adaptability-flexibility.html  outcomes, supporting criteria,
├── professionalism.html           and a live "Readings & Resources"
├── leadership.html                list for that skill
├── collaboration-teamwork.html
├── communication.html
├── resources.html         phase 1/2/3 research, literature review, SACSCOC links, downloads
├── discuss.html           "Thoughts on..." discussion channels
├── contest.html           visual identity contest
├── css/style.css          master copy of the shared styling — see note below
├── js/                    app logic + Supabase config
├── sql/schema.sql         run this in Supabase once you're ready to go live
├── downloads/             decks, focus-group protocols, activity handouts
└── SETUP-INSTRUCTIONS.md  connecting Supabase for live data
```

**Every page's CSS is inlined into that page** (in a `<style>` tag in its `<head>`), so
each `.html` file is self-contained and will render correctly even if `css/style.css`
is missing. `css/style.css` is kept in the repo as the master copy for the four
non-skill pages (index, resources, discuss, contest) — if you want to change the site's
look, it's easiest to edit `css/style.css` and then re-paste that content into each
page's `<style>` tag (or ask Claude to do it). The seven skill-profile pages carry their
own slightly different embedded stylesheet (same brand colors, a few extra rules for the
artist layout and skill cards) and aren't driven by `css/style.css` at all.

## Push it to GitHub

From inside this folder:

```bash
git init
git add .
git commit -m "Initial commit: General Education Renaissance site"
git branch -M main
git remote add origin https://github.com/<your-username>/<repo-name>.git
git push -u origin main
```

(No GitHub repo yet? Create an empty one first at github.com/new — don't initialize it
with a README, or the push above will conflict. Grab the remote URL from the green
"Code" button on the new repo's page.)

Prefer a GUI? Open **GitHub Desktop** → **Add Local Repository** → point it at this
folder → **Publish repository**. Same result, no terminal required.

## Turn it into a live website (GitHub Pages)

Because there's no build step, GitHub Pages can serve this repo as-is:

1. On GitHub, go to your repo's **Settings → Pages**.
2. Under "Build and deployment," set **Source** to **Deploy from a branch**.
3. Set **Branch** to `main` and folder to `/ (root)`. Save.
4. Wait a minute or two — GitHub will give you a URL like
   `https://<your-username>.github.io/<repo-name>/`.

That URL is live and shareable immediately, running in the same "demo mode" you've been
previewing (data saved per-browser via localStorage) until you connect Supabase.

## Connecting Supabase (for real, shared data)

Follow `SETUP-INSTRUCTIONS.md` in this folder — create a Supabase project, run
`sql/schema.sql`, create the two storage buckets, then paste your project URL and anon
key into `js/supabase-config.js`. Commit and push that one file change and the live
GitHub Pages site picks it up automatically.

## A couple of things worth knowing

- The `downloads/` folder holds the research decks, the Skills Affinity Focus Group
  protocols and draft learning outcomes, the Curriculum Council activity materials, and
  the faculty/student "define it" activities — all small enough to commit normally, no
  Git LFS needed.
- Each skill profile page now has its own live "Readings & Resources" list, backed by
  the same `literature_resources` Supabase table as the Literature Review on the
  Resources page (see the migration note in `SETUP-INSTRUCTIONS.md` if you already had
  this table before this update).
- `js/supabase-config.js` holds your Supabase **anon/public** key once you add it.
  That key is meant to be public-facing (it's what browsers use), so it's fine to
  commit — it's not a secret credential like a service-role key.
- If you'd rather keep this in an existing monorepo instead of its own repo, just drop
  the whole `gen-ed-renaissance/` folder in as a subfolder — GitHub Pages can also be
  configured to serve from a `/docs` folder if you rename it.
