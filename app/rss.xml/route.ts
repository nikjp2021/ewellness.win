import { NextResponse } from 'next/server';

export async function GET() {
  const feed = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>eWellness.win — Nexus Wellness Platform</title>
    <link>https://ewellness.win</link>
    <description>Multi-vertical holistic wellness operating system replacing scattered tools with one branded platform.</description>
    <language>en-us</language>
    <atom:link href="https://ewellness.win/rss.xml" rel="self" type="application/rss+xml" />
    <item>
      <title>Try the Live Interactive Demo</title>
      <link>https://ewellness.win/demo</link>
      <description>Explore the platform instantly with role-based demos. No signup required.</description>
    </item>
  </channel>
</rss>`;

  return new NextResponse(feed, {
    headers: {
      'Content-Type': 'application/rss+xml',
    },
  });
}