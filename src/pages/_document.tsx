import { cn } from "@/lib/utils";
import { Html, Head, Main, NextScript } from "next/document";
import { SEOElements } from "@/components/SEO";

const BED_AND_BREAKFAST_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "BedAndBreakfast",
  name: "Brin de Cocagne",
  description:
    "Maison d'hôtes de charme dans une ancienne ferme viticole du XIXe siècle à Fénols, dans le Tarn, entre Albi et Gaillac. 5 chambres climatisées, parc arboré de 2 hectares avec piscine, table d'hôtes aux produits du terroir.",
  url: "https://brindecocagne.fr",
  image: [
    "https://brindecocagne.fr/generated/hero-domaine.png",
    "https://brindecocagne.fr/og-image.png",
  ],
  telephone: "+33563554218",
  email: "contact@brindecocagne.fr",
  priceRange: "€€",
  numberOfRooms: 5,
  address: {
    "@type": "PostalAddress",
    streetAddress: "Lieu-dit Brin de Cocagne",
    addressLocality: "Fénols",
    postalCode: "81600",
    addressRegion: "Occitanie",
    addressCountry: "FR",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 43.9667,
    longitude: 1.9333,
  },
  amenityFeature: [
    { "@type": "LocationFeatureSpecification", name: "Piscine", value: true },
    { "@type": "LocationFeatureSpecification", name: "Wi-Fi fibre", value: true },
    { "@type": "LocationFeatureSpecification", name: "Climatisation", value: true },
    { "@type": "LocationFeatureSpecification", name: "Parking privé", value: true },
    { "@type": "LocationFeatureSpecification", name: "Petit-déjeuner inclus", value: true },
    { "@type": "LocationFeatureSpecification", name: "Table d'hôtes", value: true },
  ],
  sameAs: ["https://www.facebook.com/profile.php?id=61597426495880"],
};

export default function Document() {
  return (
    <Html lang="fr">
      <Head>
        <SEOElements />
        <link rel="apple-touch-icon" href="/BrindeCocagne_Vert_fondblanc_carre.png" />
        <meta name="theme-color" content="#3A4B23" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(BED_AND_BREAKFAST_SCHEMA) }}
        />
        {/*
          CRITICAL: DO NOT REMOVE THIS SCRIPT
          The Softgen AI monitoring script is essential for core app functionality.
          The application will not function without it.
        */}
        <script
          src="https://cdn.softgen.ai/script.js"
          async
          data-softgen-monitoring="true"
        />
      </Head>
      <body
        className={cn(
          "min-h-screen w-full scroll-smooth bg-background text-foreground antialiased"
        )}
      >
        <Main />
        <NextScript />

        {/* Visual Editor Script */}
        {process.env.NODE_ENV === "development" && (
          <script
            src="https://cdn.softgen.dev/visual-editor.min.js"
            async
            data-softgen-visual-editor="true"
          />
        )}
      </body>
    </Html>
  );
}