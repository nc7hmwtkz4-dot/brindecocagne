import Head from "next/head";

interface SEOProps {
  title?: string;
  description?: string;
  image?: string;
  url?: string;
}

const SITE_URL = "https://brindecocagne.fr";
const SITE_NAME = "Brin de Cocagne";
const DEFAULT_TITLE = "Brin de Cocagne - Chambre d'hôte de charme";
const DEFAULT_DESCRIPTION =
  "À Fénols dans le Tarn, à 15 min d'Albi et 20 min de Gaillac, Brin de Cocagne vous accueille dans une ancienne ferme viticole en pierre du XIXe siècle au cœur d'un parc arboré de 2 hectares avec piscine. Nos 5 chambres d'hôtes de charme climatisées, avec salle d'eau privative et Wi-Fi fibre, incluent le petit-déjeuner. Savourez aussi notre table d'hôtes conviviale aux produits du terroir et vins de Gaillac (30 €). L'adresse idéale pour un séjour authentique en Pays de Cocagne.";
const DEFAULT_IMAGE = "/og-image.png";

function getRobotsContent() {
  const allowIndexing = process.env.NEXT_PUBLIC_ALLOW_INDEXING !== "false";
  return allowIndexing ? "index, follow" : "noindex, nofollow";
}

function resolveAbsoluteUrl(path?: string) {
  if (!path) return SITE_URL;
  if (path.startsWith("http://") || path.startsWith("https://")) return path;
  return `${SITE_URL}${path.startsWith("/") ? "" : "/"}${path}`;
}

// SEO elements that can be used in _document.tsx (returns JSX without Head wrapper)
export function SEOElements({
  title = DEFAULT_TITLE,
  description = DEFAULT_DESCRIPTION,
  image = DEFAULT_IMAGE,
  url,
}: SEOProps) {
  const robotsContent = getRobotsContent();
  const canonicalUrl = resolveAbsoluteUrl(url);
  const absoluteImage = resolveAbsoluteUrl(image);

  return (
    <>
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta name="robots" content={robotsContent} />
      <link rel="icon" href="/favicon.ico" />
      <link rel="canonical" href={canonicalUrl} />

      {/* Open Graph */}
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      {image && <meta property="og:image" content={absoluteImage} />}
      <meta property="og:url" content={canonicalUrl} />
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content={SITE_NAME} />
      <meta property="og:locale" content="fr_FR" />

      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      {image && <meta name="twitter:image" content={absoluteImage} />}
    </>
  );
}

// SEO component for use in pages/_app.tsx or individual pages (uses next/head)
// Note: Flattened structure (no fragment) for better Next.js Head compatibility during hot reload
export function SEO({
  title = DEFAULT_TITLE,
  description = DEFAULT_DESCRIPTION,
  image = DEFAULT_IMAGE,
  url,
}: SEOProps) {
  const robotsContent = getRobotsContent();
  const canonicalUrl = resolveAbsoluteUrl(url);
  const absoluteImage = resolveAbsoluteUrl(image);

  return (
    <Head>
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta name="robots" content={robotsContent} />
      <link rel="icon" href="/favicon.ico" />
      <link rel="canonical" href={canonicalUrl} />

      {/* Open Graph */}
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      {image && <meta property="og:image" content={absoluteImage} />}
      <meta property="og:url" content={canonicalUrl} />
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content={SITE_NAME} />
      <meta property="og:locale" content="fr_FR" />

      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      {image && <meta name="twitter:image" content={absoluteImage} />}
    </Head>
  );
}