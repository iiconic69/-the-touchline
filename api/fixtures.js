
// Vercel serverless function. Keep your API key on the server, never in browser code.
module.exports = async (req, res) => {
  const key = process.env.API_FOOTBALL_KEY;
  if (!key) return res.status(503).json({ error: "API_FOOTBALL_KEY is not configured." });

  const date = typeof req.query.date === "string"
    ? req.query.date
    : new Date().toISOString().slice(0, 10);

  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) {
    return res.status(400).json({ error: "Invalid date." });
  }

  const league = typeof req.query.league === "string" ? req.query.league : "";
  const params = new URLSearchParams({ date });
  if (league) params.set("league", league);

  try {
    const upstream = await fetch(`https://v3.football.api-sports.io/fixtures?${params}`, {
      headers: { "x-apisports-key": key }
    });

    const body = await upstream.json();

    if (!upstream.ok || body.errors && Object.keys(body.errors).length) {
      return res.status(502).json({
        error: "Football data provider returned an error.",
        details: body.errors || upstream.statusText
      });
    }

    const fixtures = (body.response || []).map(x => ({
      id: x.fixture.id,
      date: x.fixture.date,
      status: {
        short: x.fixture.status.short,
        elapsed: x.fixture.status.elapsed
      },
      home: x.teams.home.name,
      away: x.teams.away.name,
      goalsHome: x.goals.home,
      goalsAway: x.goals.away,
      league: x.league.name,
      leagueId: x.league.id,
      country: x.league.country
    }));

    res.setHeader("Cache-Control", "s-maxage=30, stale-while-revalidate=60");
    return res.status(200).json({
      source: "API-Football",
      demo: false,
      fixtures
    });
  } catch (e) {
    return res.status(502).json({
      error: "Could not reach football data provider."
    });
  }
};

