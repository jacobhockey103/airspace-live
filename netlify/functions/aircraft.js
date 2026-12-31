export default async () => {
  const url = "https://api.adsb.lol/v2/lat/44.83/lon/-79.16/dist/100";
  const headers = {
    "Accept": "application/json",
    "User-Agent": "AirspaceLive/1.0 (public aircraft map)"
  };
  try {
    const upstream = await fetch(url, { headers, signal: AbortSignal.timeout(10000) });
    if (!upstream.ok) {
      return new Response(JSON.stringify({ error: "Aircraft provider returned " + upstream.status }), {
        status: 502, headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" }
      });
    }
    const data = await upstream.json();
    return new Response(JSON.stringify(data), {
      status: 200,
      headers: {
        "content-type": "application/json; charset=utf-8",
        "cache-control": "public, max-age=8, stale-while-revalidate=7",
        "access-control-allow-origin": "*"
      }
    });
  } catch (error) {
    return new Response(JSON.stringify({ error: "Unable to reach aircraft data provider" }), {
      status: 502, headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" }
    });
  }
};