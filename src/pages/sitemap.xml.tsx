import type { GetServerSideProps } from "next";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://brindecocagne.fr";

interface SitemapPage {
  path: string;
  priority: string;
  changefreq: string;
}

const PAGES: SitemapPage[] = [
  { path: "/", priority: "1.0", changefreq: "weekly" },
  { path: "/la-maison", priority: "0.9", changefreq: "monthly" },
  { path: "/les-chambres", priority: "0.9", changefreq: "monthly" },
  { path: "/la-region", priority: "0.8", changefreq: "monthly" },
  { path: "/contact", priority: "0.8", changefreq: "monthly" },
  { path: "/conditions-reservation", priority: "0.3", changefreq: "yearly" },
  { path: "/mentions-legales", priority: "0.3", changefreq: "yearly" },
  { path: "/politique-confidentialite", priority: "0.3", changefreq: "yearly" },
];

function generateSitemapXml(): string {
  const today = new Date().toISOString().split("T")[0];

  const urls = PAGES.map(
    (page) => `
  <url>
    <loc>${SITE_URL}${page.path}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${page.changefreq}</changefreq>
    <priority>${page.priority}</priority>
  </url>`
  ).join("");

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls}
</urlset>`;
}

export const getServerSideProps: GetServerSideProps = async ({ res }) => {
  const sitemap = generateSitemapXml();

  res.setHeader("Content-Type", "application/xml");
  res.setHeader("Cache-Control", "public, s-maxage=86400, stale-while-revalidate=43200");
  res.write(sitemap);
  res.end();

  return { props: {} };
};

export default function SiteMap(): null {
  return null;
}