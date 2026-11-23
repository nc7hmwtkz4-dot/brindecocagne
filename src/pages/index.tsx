import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Home, Bed, UtensilsCrossed, Waves } from "lucide-react";
import { SEO } from "@/components/SEO";

export default function HomePage() {
  return (
    <>
      <SEO 
        title="Brin de Cocagne - Chambres d'hôtes de charme à Fénols (Tarn)"
        description="Maison d'hôtes de charme dans une ancienne ferme viticole du XIXe siècle. 5 chambres, table d'hôtes et piscine entre Albi et Gaillac."
      />
      <Navigation />
      
      <main>
        <section className="relative h-[85vh] flex items-center justify-center bg-gradient-to-br from-muted to-background">
          <div className="container text-center space-y-8 px-4">
            <h1 className="font-serif text-5xl md:text-7xl font-bold text-foreground tracking-tight">
              Brin de Cocagne
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Maison d'hôtes de charme dans une ancienne ferme viticole du XIXe siècle,
              au cœur du Tarn entre Albi et Gaillac
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
              <Button size="lg" asChild>
                <Link href="/chambres">Découvrir nos chambres</Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link href="/contact">Demander un séjour</Link>
              </Button>
            </div>
          </div>
        </section>

        <section className="py-20 bg-background">
          <div className="container">
            <div className="text-center mb-16 space-y-4">
              <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground">
                Un domaine d'exception
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
                326 m² de bâtisse en pierre sur près de 2 hectares arborés et fruitiers,
                terrasse couverte, four à pain et piscine 8x4m
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="bg-card rounded-lg p-8 text-center space-y-4 border border-border hover:shadow-lg transition-shadow">
                <div className="w-16 h-16 mx-auto rounded-full bg-accent/10 flex items-center justify-center">
                  <Bed className="h-8 w-8 text-accent" />
                </div>
                <h3 className="font-serif text-2xl font-semibold text-foreground">
                  5 Chambres de charme
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  Chaque chambre offre un confort raffiné avec sanitaires privatifs,
                  dans le respect de l'authenticité des lieux
                </p>
                <Button variant="outline" size="sm" asChild>
                  <Link href="/chambres">Voir les chambres</Link>
                </Button>
              </div>

              <div className="bg-card rounded-lg p-8 text-center space-y-4 border border-border hover:shadow-lg transition-shadow">
                <div className="w-16 h-16 mx-auto rounded-full bg-accent/10 flex items-center justify-center">
                  <UtensilsCrossed className="h-8 w-8 text-accent" />
                </div>
                <h3 className="font-serif text-2xl font-semibold text-foreground">
                  Table d'hôtes
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  Menu unique à 30 € par couvert, produits locaux et terroir,
                  avec 1 verre de vin de Gaillac inclus
                </p>
                <Button variant="outline" size="sm" asChild>
                  <Link href="/la-maison#table-dhotes">En savoir plus</Link>
                </Button>
              </div>

              <div className="bg-card rounded-lg p-8 text-center space-y-4 border border-border hover:shadow-lg transition-shadow">
                <div className="w-16 h-16 mx-auto rounded-full bg-accent/10 flex items-center justify-center">
                  <Waves className="h-8 w-8 text-accent" />
                </div>
                <h3 className="font-serif text-2xl font-semibold text-foreground">
                  Piscine 8x4m
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  Profitez de notre piscine dans un cadre verdoyant et paisible,
                  entourée d'arbres fruitiers
                </p>
                <Button variant="outline" size="sm" asChild>
                  <Link href="/la-maison">Découvrir le domaine</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        <section className="py-20 bg-muted/30">
          <div className="container">
            <div className="max-w-4xl mx-auto text-center space-y-8">
              <Home className="h-16 w-16 mx-auto text-accent" />
              <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground">
                Découvrez le Tarn
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Idéalement situés à Fénols entre Albi et Gaillac, nos chambres d'hôtes
                vous offrent un point de départ parfait pour explorer le vignoble de Gaillac,
                la cité épiscopale d'Albi et les trésors du Tarn
              </p>
              <Button size="lg" variant="default" asChild>
                <Link href="/region">Explorer la région</Link>
              </Button>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}