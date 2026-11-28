# Deploying to Vercel — from zero

## One-time setup
1. **Node.js** (LTS) — https://nodejs.org . Check with `node -v`.
2. **A Vercel account** — sign up free at https://vercel.com (use "Continue with GitHub").
3. **Push the code to GitHub** (already set up: `origin` = abhichaudhary31/wedding-design_v1)
   ```bash
   git add -A
   git commit -m "Wedding invitation"
   git push origin main
   ```

## Option A — Easiest: connect GitHub to Vercel (recommended)
1. Go to https://vercel.com/new and choose **Import Git Repository**.
2. Pick `wedding-design_v1`. Vercel detects **Next.js** by itself — leave every setting as is.
3. Click **Deploy**. In about a minute you get a link like `https://wedding-design-v1.vercel.app`.
4. From then on, every `git push` to `main` redeploys the site automatically.

## Option B — From the terminal with the script
```bash
./scripts/deploy.sh          # preview link (for testing)
./scripts/deploy.sh --prod   # the real public link
```
The script installs dependencies, checks the site builds, installs and logs in to the Vercel CLI if needed, then deploys.
The first time it asks a few questions: accept the defaults (scope = your account, link to existing project = No, project name, `./` as the folder).

## Custom domain (optional)
Vercel dashboard → your project → **Settings → Domains** → add your domain and follow the DNS instructions.

## Before sharing publicly
- You are publishing pictures and two audio clips that came from other people / WhatsApp. Make sure you have the right to use them.
- Large files: the two songs are ~10 MB. That is fine for Vercel and GitHub.
- On phones, music starts only after the first tap (browser rule).
