# Nethmi Herath portfolio (Next.js)

## Run
1. `npm install`
2. `cp .env.example .env.local` and set the values below
3. `npm run dev` then open http://localhost:3000

## Environment variables
- `NEXT_PUBLIC_SITE_URL`: your real public URL, for example https://yourname.vercel.app (used by canonical link, sitemap, robots and structured data)
- `NEXT_PUBLIC_GOOGLE_VERIFICATION`: the code Google Search Console gives you (optional)
- `ANTHROPIC_API_KEY`: for the real AI chat (optional, falls back to built-in answers)

## SEO checklist after you deploy
1. Set `NEXT_PUBLIC_SITE_URL` in Vercel, redeploy.
2. Add the site in Google Search Console and submit `/sitemap.xml`. Also add it to Bing Webmaster Tools.
3. Put the portfolio link in the website or bio field of GitHub, LinkedIn, YouTube, Medium, Instagram and Facebook. Those links tell search engines the profiles belong to the same person.
4. Use the same name, "Nethmi Herath", everywhere.
5. Share the link in a Medium post or a LinkedIn post. Rankings take weeks, not hours.

Content lives in `app/page.tsx` and `lib/data.ts`. Social links are in `lib/data.ts`.
