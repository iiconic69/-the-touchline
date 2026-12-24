# THE TOUCHLINE — Database and authentication setup

## Create the Supabase project
1. Open https://supabase.com/ and create a project.
2. Save the database password securely.
3. In Project Settings > API, copy the Project URL and the publishable/anon key.
4. In SQL Editor, run `supabase/schema.sql`.
5. In Authentication > Providers, enable Email. Configure email confirmation and password reset URLs for your deployed domain.
6. In Authentication > URL Configuration, add your production site URL and local development URL to the allowed redirect URLs.

## Security
- Never put the Supabase service-role key in browser JavaScript.
- A Supabase publishable/anon key is designed for browser use only when Row Level Security is enabled.
- The supplied schema enables RLS and scopes private favourites to their owner. Review and test policies before accepting public traffic.
- Add spam protection, moderation, rate limiting and reporting before enabling public comments/discussions.

## Integration status
The initial website package includes a server-side football-data proxy and browser-local favourites. This SQL file creates the database foundation, but the website does not yet use Supabase for sign-in or synced favourites. That integration requires adding the Supabase client, environment variables, login/registration screens, session handling, and server-side authorization. Do not tell users account registration is live until those steps have been implemented and tested.
