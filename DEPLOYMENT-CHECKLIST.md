# THE TOUCHLINE — public launch checklist

Brand: THE TOUCHLINE
Slogan: Where football lives.
Launch sequence: Africa first, then worldwide.

## Required accounts and secrets
- [ ] GitHub account and private repository
- [ ] Vercel account and project deployment
- [ ] Supabase project and database
- [ ] API-Football account and API key
- [ ] Domain selected, availability checked, purchased and DNS configured
- [ ] Environment variables configured in Vercel:
  - `API_FOOTBALL_KEY` (server only)
  - `SUPABASE_URL`
  - `SUPABASE_ANON_KEY` or publishable key (browser-safe only with RLS)
  - Never expose Supabase service-role key in the browser

## Release gates
- [ ] API provider's coverage, attribution and commercial display rights reviewed
- [ ] Authentication and email verification tested
- [ ] RLS policies tested with two separate user accounts
- [ ] Mobile Safari and Android Chrome tested
- [ ] Privacy notice, terms, contact details and cookie disclosures reviewed for target markets
- [ ] News content and imagery licensed or original
- [ ] Abuse reporting, moderation, backups and monitoring configured
- [ ] Test match results against provider source and label update times
- [ ] Performance and API rate limits tested

## Important
The supplied project is a deployable starter, not a deployed production service. It has no production URL until an owner connects hosting and DNS accounts. Do not commit API keys or database secrets to GitHub.
