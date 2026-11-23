import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { SEO } from "@/components/SEO";
import Link from "next/link";

export default function MentionsLegalesPage() {
  return (
    <>
      <SEO 
        title="Mentions légales - Brin de Cocagne"
        description="Mentions légales de Brin de Cocagne, maison d'hôtes de charme à Fénols dans le Tarn."
      />
      <Navigation />
      
      <main>
        <section className="py-20 bg-gradient-to-br from-background to-muted/30">
          <div className="container">
            <div className="max-w-4xl mx-auto text-center space-y-6">
              <h1 className="font-serif text-5xl md:text-6xl font-bold text-foreground">
                Mentions légales
              </h1>
            </div>
          </div>
        </section>

        <section className="py-16 bg-background">
          <div className="container">
            <div className="max-w-4xl mx-auto prose prose-lg">
              <div className="space-y-8 text-foreground">
                <div>
                  <h2 className="font-serif text-2xl font-bold mb-4">Éditeur du site</h2>
                  <p className="text-muted-foreground leading-relaxed">
                    <strong>Brin de Cocagne</strong><br />
                    Maison d'hôtes de charme<br />
                    Fénols<br />
                    81600 Gaillac<br />
                    France
                  </p>
                  <p className="text-muted-foreground mt-4">
                    Email : contact@brindecocagne.com<br />
                    Téléphone : [À compléter]
                  </p>
                </div>

                <div>
                  <h2 className="font-serif text-2xl font-bold mb-4">Directeur de publication</h2>
                  <p className="text-muted-foreground leading-relaxed">
                    [Nom du directeur de publication à compléter]
                  </p>
                </div>

                <div>
                  <h2 className="font-serif text-2xl font-bold mb-4">Hébergement</h2>
                  <p className="text-muted-foreground leading-relaxed">
                    Ce site est hébergé par :<br />
                    [Informations d'hébergement à compléter]
                  </p>
                </div>

                <div>
                  <h2 className="font-serif text-2xl font-bold mb-4">Propriété intellectuelle</h2>
                  <p className="text-muted-foreground leading-relaxed">
                    L'ensemble de ce site relève de la législation française et internationale 
                    sur le droit d'auteur et la propriété intellectuelle. Tous les droits de 
                    reproduction sont réservés, y compris pour les documents téléchargeables 
                    et les représentations iconographiques et photographiques.
                  </p>
                  <p className="text-muted-foreground leading-relaxed mt-4">
                    La reproduction de tout ou partie de ce site sur un support électronique 
                    quel qu'il soit est formellement interdite sauf autorisation expresse du 
                    directeur de la publication.
                  </p>
                </div>

                <div>
                  <h2 className="font-serif text-2xl font-bold mb-4">Données personnelles</h2>
                  <p className="text-muted-foreground leading-relaxed">
                    Conformément à la loi « Informatique et Libertés » du 6 janvier 1978 
                    modifiée et au Règlement Général sur la Protection des Données (RGPD), 
                    vous disposez d'un droit d'accès, de rectification et de suppression des 
                    données vous concernant.
                  </p>
                  <p className="text-muted-foreground leading-relaxed mt-4">
                    Pour exercer ce droit, veuillez nous contacter à l'adresse : 
                    contact@brindecocagne.com
                  </p>
                  <p className="text-muted-foreground leading-relaxed mt-4">
                    Pour plus d'informations, consultez notre{" "}
                    <Link href="/politique-confidentialite" className="text-accent hover:underline">
                      politique de confidentialité
                    </Link>.
                  </p>
                </div>

                <div>
                  <h2 className="font-serif text-2xl font-bold mb-4">Cookies</h2>
                  <p className="text-muted-foreground leading-relaxed">
                    Ce site n'utilise pas de cookies de suivi ou de publicité. Seuls des 
                    cookies techniques strictement nécessaires au fonctionnement du site 
                    peuvent être utilisés.
                  </p>
                </div>

                <div>
                  <h2 className="font-serif text-2xl font-bold mb-4">Crédits</h2>
                  <p className="text-muted-foreground leading-relaxed">
                    Conception et réalisation : [À compléter]<br />
                    Photographies : [À compléter]<br />
                    Logo et identité visuelle : [À compléter]
                  </p>
                </div>

                <div className="bg-muted/20 rounded-lg p-6 mt-8">
                  <p className="text-sm text-muted-foreground">
                    Dernière mise à jour : {new Date().toLocaleDateString("fr-FR", { 
                      year: "numeric", 
                      month: "long", 
                      day: "numeric" 
                    })}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}