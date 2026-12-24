# TOUCHLINE — launch guide

This is a deployable first MVP, not yet a complete production business. It includes a responsive website, installable PWA shell, local saved clubs/matches, search/filter controls and a secure server-side football-data API route.

## 1. What works now
- Responsive desktop and mobile layout.
- Navigation for Scores, News, Leagues and My teams.
- Search and competition/date filters.
- Save clubs and matches in the visitor's browser.
- PWA install prompt where supported.
- Server-side API proxy so the football API key is not exposed in browser JavaScript.

## 2. Connect real football data
1. Create an account at https://www.api-football.com/ and review its current plans and coverage.
2. Copy your API key.
3. Deploy this project to Vercel.
4. In Vercel project settings, add an Environment Variable named `API_FOOTBALL_KEY` with your key as its value. Do not put the key in `app.js`, HTML, or a public repository.
5. Redeploy. The match centre will request fixtures through `/api/fixtures`.

The provider's free plan currently advertises 100 requests/day and limits available seasons. Check current coverage and terms before relying on it commercially. A production audience may require a paid plan.

## 3. Publish the website
1. Create a GitHub account and a new private repository.
2. Upload the contents of this folder to the repository.
3. Create a Vercel account and import the repository.
4. Deploy. Vercel will provide a public `*.vercel.app` address.
5. Add your own domain later through Vercel's project settings and update DNS at your domain registrar.

Alternative: run `npm install -g vercel`, then `vercel` from this folder and follow the prompts.

## 4. Mobile app
This first release is a Progressive Web App (PWA). Visitors can use their browser's Add to Home Screen / Install option. It is not yet published in Apple App Store or Google Play. A store app can be built later using the same product/backend with a framework such as React Native or Capacitor.

## 5. Important before public launch
- Add a real database and authentication for accounts, synced favourites, comments and moderation. Browser localStorage is device-only and is not an account system.
- Build a proper editorial/news source and obtain rights/permissions for articles, photos, logos and feeds. The News section is intentionally a placeholder.
- Add privacy policy, terms of use, cookie notice where applicable, contact/support details and abuse-reporting process.
- Add server-side rate limits, monitoring, backups and error logging.
- Confirm data provider licensing allows your intended public/commercial display and attribution.
- Test API limits and caching during busy match windows.

## 6. Suggested low-cost stack
- Hosting: Vercel Hobby for initial development; review its terms and limits before commercial use.
- Football data: API-Football free tier for initial testing; upgrade only when coverage/traffic requires it.
- Database/auth: Supabase free tier for an early prototype; review inactivity pauses and limits.
- Domain: buy only after checking availability and trademark conflicts for TOUCHLINE.

## 7. Current limitations
No real fixtures are shown until the API key is configured. No user accounts, cross-device sync, live push notifications, editorial news feed, payments, ads, or app-store package are included yet. Do not represent demo or placeholder content as live match information.
