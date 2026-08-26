const baseUrl = process.env.BASE_URL ?? "http://127.0.0.1:3000";
const userAgents = {
  browser:
    "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 Chrome/140.0 Safari/537.36",
  googlebot:
    "Mozilla/5.0 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)",
};
const markers = {
  title: /<title[\s>]/i,
  description: /<meta\b[^>]*\bname=["']description["'][^>]*>/i,
  canonical: /<link\b[^>]*\brel=["']canonical["'][^>]*>/i,
  googlebot: /<meta\b[^>]*\bname=["']googlebot["'][^>]*>/i,
  h1: /<h1[\s>]/i,
};

for (const [label, userAgent] of Object.entries(userAgents)) {
  const response = await fetch(baseUrl, {
    headers: { Accept: "text/html", "User-Agent": userAgent },
  });
  const html = await response.text();
  const offsets = Object.fromEntries(
    Object.entries(markers).map(([name, pattern]) => {
      const index = html.search(pattern);
      return [name, index < 0 ? null : Buffer.byteLength(html.slice(0, index))];
    }),
  );
  console.log(
    JSON.stringify(
      {
        label,
        status: response.status,
        htmlBytes: Buffer.byteLength(html),
        postponed: response.headers.get("x-nextjs-postponed"),
        cacheControl: response.headers.get("cache-control"),
        offsets,
      },
      null,
      2,
    ),
  );
}

