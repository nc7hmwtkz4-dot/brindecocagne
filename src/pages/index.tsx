import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import Image from "next/image";
import { Home, Bed, UtensilsCrossed, Waves, ArrowRight } from "lucide-react";
import { SEO } from "@/components/SEO";

export default function HomePage() {
  return (
    <>
      <SEO 
        title="Brin de Cocagne - Chambres d'hôtes de charme à Fénols (Tarn)"
        description="Maison d'hôtes de charme dans une ancienne ferme viticole du XIXe siècle. 5 chambres, table d'hôtes et piscine entre Albi et Gaillac."
        image="/photo_3a23141767f89c2b50603039665c13cb.jpg"
      />
      <Navigation />
      
      <main>
        {/* Hero Section */}
        <section className="relative h-screen min-h-[700px] flex items-center justify-center overflow-hidden">
          <Image
            src="/photo_3a23141767f89c2b50603039665c13cb.jpg"
            alt="Façade en pierre de la maison d'hôtes Brin de Cocagne au coucher du soleil"
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-secondary/60 via-secondary/40 to-secondary/80" />
          
          <div className="relative container text-center space-y-8 px-4 z-10">
            <div className="space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-1000">
              <h1 className="font-serif text-6xl md:text-8xl font-bold text-background tracking-tight drop-shadow-lg">
                Brin de Cocagne
              </h1>
              <p className="text-xl md:text-3xl text-background/95 max-w-3xl mx-auto leading-relaxed font-light drop-shadow-md">
                Maison d'hôtes de charme dans une ancienne ferme viticole du <span className="font-serif">XIX</span><sup>e</sup> siècle
              </p>
              <p className="text-lg md:text-xl text-background/90 max-w-2xl mx-auto drop-shadow-md">
                Au cœur du Tarn, entre Albi et Gaillac
              </p>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-8 animate-in fade-in slide-in-from-bottom-4 duration-1000 delay-300">
              <Button size="lg" className="bg-background text-foreground hover:bg-background/90 shadow-xl" asChild>
                <Link href="/chambres">
                  Découvrir nos chambres
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button 
                size="lg" 
                variant="outline" 
                className="border-background/80 text-background hover:bg-background/10 hover:text-background shadow-xl backdrop-blur-sm" 
                asChild
              >
                <Link href="/contact">Demander un séjour</Link>
              </Button>
            </div>
          </div>

          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
            <div className="w-6 h-10 border-2 border-background/60 rounded-full flex items-start justify-center p-2">
              <div className="w-1 h-3 bg-background/60 rounded-full" />
            </div>
          </div>
        </section>

        {/* Présentation du domaine */}
        <section className="py-24 bg-background">
          <div className="container max-w-6xl">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div className="space-y-6">
                <div className="inline-block">
                  <span className="text-sm font-semibold text-accent tracking-wider uppercase">Notre histoire</span>
                  <div className="h-0.5 w-16 bg-accent mt-2" />
                </div>
                <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground leading-tight">
                  Une ferme viticole du <span className="font-serif">XIX</span><sup>e</sup> siècle
                </h2>
                <div className="space-y-4 text-muted-foreground leading-relaxed">
                  <p>
                    Brin de Cocagne est une maison d'hôtes lovée dans une authentique ferme viticole 
                    du <span className="font-serif">XIX</span><sup>e</sup> siècle, nichée au cœur du village de Fénols dans le Tarn.
                  </p>
                  <p>
                    Notre bâtisse en pierre de 326 m² s'étend sur près de 2 hectares de terrain arboré 
                    et fruitier, offrant calme et sérénité à nos hôtes. Avec sa terrasse couverte, 
                    son four à pain traditionnel et sa piscine de 8x4 mètres, le domaine invite à la 
                    détente et au ressourcement.
                  </p>
                  <p className="font-semibold text-foreground">
                    Un lieu où l'authenticité du terroir rencontre le confort moderne.
                  </p>
                </div>
                <Button variant="outline" size="lg" asChild>
                  <Link href="/la-maison">
                    Découvrir la maison
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </div>
              
              <div className="relative">
                <div className="relative aspect-[4/3] rounded-lg overflow-hidden shadow-xl">
                  <Image
                    src="/generated/hero-domaine.png"
                    alt="Vue aérienne du domaine Brin de Cocagne : bâtisse en pierre du XIXe siècle, piscine et vignobles environnants"
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                </div>
                <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-accent/10 rounded-lg -z-10" />
                <div className="absolute -top-6 -left-6 w-24 h-24 bg-accent/5 rounded-lg -z-10" />
              </div>
            </div>
          </div>
        </section>

        {/* Highlights Grid */}
        <section className="py-24 bg-muted/30">
          <div className="container">
            <div className="text-center mb-16 space-y-4">
              <span className="text-sm font-semibold text-accent tracking-wider uppercase">Ce qui vous attend</span>
              <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground">
                L'art de recevoir
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
              <div className="bg-card rounded-xl p-10 text-center space-y-6 border border-border hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                <div className="w-20 h-20 mx-auto rounded-full bg-accent/10 flex items-center justify-center">
                  <Bed className="h-10 w-10 text-accent" />
                </div>
                <div className="space-y-3">
                  <h3 className="font-serif text-2xl font-semibold text-foreground">
                    5 Chambres de charme
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Chaque chambre offre un confort raffiné avec sanitaires privatifs,
                    dans le respect de l'authenticité des lieux
                  </p>
                </div>
                <Button variant="ghost" size="sm" className="group" asChild>
                  <Link href="/chambres">
                    Voir les chambres
                    <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </Button>
              </div>

              <div className="bg-card rounded-xl p-10 text-center space-y-6 border border-border hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                <div className="w-20 h-20 mx-auto rounded-full bg-accent/10 flex items-center justify-center">
                  <UtensilsCrossed className="h-10 w-10 text-accent" />
                </div>
                <div className="space-y-3">
                  <h3 className="font-serif text-2xl font-semibold text-foreground">
                    Table d'hôtes
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Menu unique à 30 € par couvert, produits locaux et terroir,
                    avec 1 verre de vin de Gaillac inclus
                  </p>
                </div>
                <Button variant="ghost" size="sm" className="group" asChild>
                  <Link href="/la-maison#table-dhotes">
                    En savoir plus
                    <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </Button>
              </div>

              <div className="bg-card rounded-xl p-10 text-center space-y-6 border border-border hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                <div className="w-20 h-20 mx-auto rounded-full bg-accent/10 flex items-center justify-center">
                  <Waves className="h-10 w-10 text-accent" />
                </div>
                <div className="space-y-3">
                  <h3 className="font-serif text-2xl font-semibold text-foreground">
                    Piscine 8x4m
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Profitez de notre piscine dans un cadre verdoyant et paisible,
                    entourée d'arbres fruitiers
                  </p>
                </div>
                <Button variant="ghost" size="sm" className="group" asChild>
                  <Link href="/la-maison">
                    Découvrir le domaine
                    <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Région */}
        <section className="py-24 bg-secondary text-background">
          <div className="container">
            <div className="max-w-4xl mx-auto text-center space-y-8">
              <Home className="h-16 w-16 mx-auto text-background/80" />
              <div className="space-y-4">
                <h2 className="font-serif text-4xl md:text-5xl font-bold">
                  Explorez le Tarn
                </h2>
                <p className="text-lg md:text-xl text-background/90 leading-relaxed max-w-3xl mx-auto">
                  Idéalement situés à Fénols entre Albi et Gaillac, nos chambres d'hôtes
                  vous offrent un point de départ parfait pour explorer le vignoble de Gaillac,
                  la cité épiscopale d'Albi et les trésors du Tarn
                </p>
              </div>
              <Button 
                size="lg" 
                variant="outline" 
                className="border-background text-background hover:bg-background hover:text-secondary shadow-lg"
                asChild
              >
                <Link href="/la-region">
                  Explorer la région
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}