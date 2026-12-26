import { NextResponse } from 'next/server';

export async function GET() {
  const robots = `User-agent: *
Disallow: /demo/
Disallow: /admin/
Disallow: /api/
Disallow: /checkout/
Disallow: /*?*
Allow: /

Sitemap: https://ewellness.win/sitemap.xml

Crawl-delay: 1

User-agent: Googlebot
Allow: /

User-agent: Bingbot
Allow: /

User-agent: ChatGPTBot
User-agent: Google-Extended
Allow: /`;

  return new NextResponse(robots, {
    headers: {
      'Content-Type': 'text/plain',
      'Cache-Control': 'public, max-age=3600',
    },
  });
}