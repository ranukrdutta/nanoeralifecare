# Deployment guide (beginner)

Do not deploy until the checks in REMAINING_WORK.md steps 1-3 pass. Free tiers are fine for a prototype demo, not for a commercial healthcare service with real patient data.

## Accounts needed
GitHub, Supabase, Vercel or Netlify. Install Node.js 20+ and Git.

## 1. Run locally
```bash
npm ci
cp .env.example .env.local   # fill VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY
npm run dev
```
## 2. Supabase
Create a project. Put the Project URL and anon key in `.env.local`. Never use the service_role key in the frontend. Apply migrations in `supabase/migrations/` in filename order (Supabase CLI `supabase db push`, or paste each file into the SQL editor). Do this on a test project first.
## 3. First admin
Follow "Create the first super administrator" in `README.md`.
## 4. Hosting
Import the GitHub repository in Vercel or Netlify. Build command `npm run build`, output `dist`. Set the environment variables there. Add your site URL to Supabase Auth URL Configuration.
## 5. Domain and Google Search Console
Add your domain in the host, replace `YOUR-DOMAIN` in `public/robots.txt` and `public/sitemap.xml`, rebuild, then in Google Search Console add the property, verify ownership (DNS record) and submit `https://your-domain/sitemap.xml`. Indexing takes time and is not guaranteed.
## Troubleshooting
Blank page: check env variables. "Not connected" notices: Supabase variables missing. Sign-up emails not arriving: check Supabase Auth settings.
