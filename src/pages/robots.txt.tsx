import type { GetServerSideProps } from "next";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://brindecocagne.fr";

function generateRobotsTxt(): string {
  const allowIndexing = process.env.NEXT_PUBLIC_ALLOW_INDEXING !== "false";

  if (!allowIndexing) {
    return `User-agent: *
Disallow: /
`;
  }

  return `User-agent: *
Allow: /
Disallow: /api/
Disallow: /coming-soon

Sitemap: ${SITE_URL}/sitemap.xml
`;
}

export const getServerSideProps: GetServerSideProps = async ({ res }) => {
  const robots = generateRobotsTxt();

  res.setHeader("Content-Type", "text/plain");
  res.setHeader("Cache-Control", "public, s-maxage=86400, stale-while-revalidate=43200");
  res.write(robots);
  res.end();

  return { props: {} };
};

export default function RobotsTxt(): null {
  return null;
}