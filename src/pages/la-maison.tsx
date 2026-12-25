import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Home, Coffee, UtensilsCrossed, Waves, TreePine, Sun } from "lucide-react";
import { SEO } from "@/components/SEO";
import Image from "next/image";

export default function LaMaisonPage() {
  return (
    <>
      <SEO 
        title="La Maison | Brin de Cocagne - Maison d'hôtes de charme dans le Tarn"
        description="Découvrez notre ancienne ferme viticole du XIXe siècle à Fénols. Maison d'hôtes de charme avec parc de 2 hectares, piscine chauffée et table d'hôtes dans le Tarn."
      />
      <Navigation />
      
      <main>
        <section className="py-20 bg-gradient-to-br from-background to-muted/30">
          <div className="container">
            <div className="max-w-4xl mx-auto text-center space-y-6">
              <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-foreground">
                Notre maison d'hôtes de charme et sa table d'hôtes à Fénols
              </h1>
              <p className="text-xl text-muted-foreground leading-relaxed">
                Une ancienne ferme viticole du XIXe siècle, transformée avec soin
                en maison d'hôtes de charme au cœur du Tarn
              </p>
            </div>
          </div>
        </section>

        <section className="py-20 bg-background">
          <div className="container">
            <div className="max-w-5xl mx-auto space-y-16">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                <div className="space-y-8">
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 rounded-full bg-accent/10 flex items-center justify-center flex-shrink-0">
                      <Home className="h-7 w-7 text-accent" />
                    </div>
                    <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground">
                      L'histoire de notre ferme viticole tarnaise
                    </h2>
                  </div>
                  
                  <div className="prose prose-lg max-w-none">
                    <p className="text-muted-foreground leading-relaxed text-lg">
                      Nichée au cœur du village de Fénols, notre bâtisse en pierre de <strong>326 m²</strong> témoigne 
                      de l'histoire viticole du Tarn. Entièrement restaurée dans le respect de son authenticité, 
                      elle s'épanouit sur un terrain arboré et fruitier de près de <strong>2 hectares</strong>, 
                      offrant calme et sérénité à nos hôtes.
                    </p>
                  </div>
                </div>
                <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-lg">
                  <Image 
                    src="/IMG_2350.jpeg" 
                    alt="Façade en pierre de la maison d'hôtes Brin de Cocagne, ancienne ferme viticole du Tarn" 
                    fill 
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
                <div className="bg-muted/30 rounded-lg p-6 space-y-3">
                  <div className="flex items-center gap-3">
                    <TreePine className="h-6 w-6 text-accent" />
                    <h3 className="font-serif text-xl font-semibold">Parc arboré</h3>
                  </div>
                  <p className="text-muted-foreground leading-relaxed">
                    Un écrin de verdure de 2 hectares avec arbres fruitiers, 
                    offrant ombre et fraîcheur durant les chaudes journées d'été
                  </p>
                </div>

                <div className="bg-muted/30 rounded-lg p-6 space-y-3">
                  <div className="flex items-center gap-3">
                    <Waves className="h-6 w-6 text-accent" />
                    <h3 className="font-serif text-xl font-semibold">Piscine 8x4m</h3>
                  </div>
                  <p className="text-muted-foreground leading-relaxed">
                    Une piscine chauffée dans un cadre naturel et paisible, 
                    pour des moments de détente inoubliables
                  </p>
                </div>

                <div className="bg-muted/30 rounded-lg p-6 space-y-3">
                  <div className="flex items-center gap-3">
                    <Sun className="h-6 w-6 text-accent" />
                    <h3 className="font-serif text-xl font-semibold">Terrasse couverte</h3>
                  </div>
                  <p className="text-muted-foreground leading-relaxed">
                    Un espace convivial pour les petits-déjeuners et moments de partage, 
                    à l'abri du soleil
                  </p>
                </div>

                <div className="bg-muted/30 rounded-lg p-6 space-y-3">
                  <div className="flex items-center gap-3">
                    <UtensilsCrossed className="h-6 w-6 text-accent" />
                    <h3 className="font-serif text-xl font-semibold">Four à pain</h3>
                  </div>
                  <p className="text-muted-foreground leading-relaxed">
                    Un authentique four à pain d'époque, 
                    témoignage du passé agricole de la propriété
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="py-20 bg-muted/20">
          <div className="container">
            <div className="max-w-5xl mx-auto space-y-12">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-full bg-accent/10 flex items-center justify-center flex-shrink-0">
                  <Coffee className="h-7 w-7 text-accent" />
                </div>
                <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground">
                  Le petit-déjeuner et la vie de la maison
                </h2>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                <div className="relative aspect-square md:aspect-[4/3] rounded-2xl overflow-hidden shadow-lg order-2 lg:order-1">
                  <Image 
                    src="/IMG_2360.jpeg" 
                    alt="Petit-déjeuner gourmand servi sur la terrasse de la maison d'hôtes Brin de Cocagne" 
                    fill 
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                  />
                </div>
                
                <div className="grid grid-cols-1 gap-8 order-1 lg:order-2">
                  <div className="space-y-4">
                    <h3 className="font-serif text-2xl font-semibold text-foreground">
                      Accueil personnalisé
                    </h3>
                    <p className="text-muted-foreground leading-relaxed">
                      Nous vous accueillons en personne pour vous faire découvrir les lieux 
                      et vous transmettre toutes les clés d'un séjour réussi. Notre présence 
                      discrète et attentive garantit votre confort tout au long de votre visite.
                    </p>
                  </div>

                  <div className="space-y-4">
                    <h3 className="font-serif text-2xl font-semibold text-foreground">
                      Petit-déjeuner compris
                    </h3>
                    <p className="text-muted-foreground leading-relaxed">
                      Un petit-déjeuner copieux et gourmand est inclus dans le tarif de la nuitée. 
                      Servi entre <strong>8h30 et 10h</strong> sur notre terrasse couverte ou dans 
                      la salle à manger selon vos préférences et la météo.
                    </p>
                  </div>

                  <div className="space-y-4">
                    <h3 className="font-serif text-2xl font-semibold text-foreground">
                      Horaires flexibles
                    </h3>
                    <p className="text-muted-foreground leading-relaxed">
                      <strong>Arrivée :</strong> à partir de 17h<br />
                      <strong>Départ :</strong> avant 11h<br />
                      Des arrangements sont possibles selon disponibilité, n'hésitez pas à nous consulter.
                    </p>
                  </div>

                  <div className="space-y-4">
                    <h3 className="font-serif text-2xl font-semibold text-foreground">
                      Conseils et partage
                    </h3>
                    <p className="text-muted-foreground leading-relaxed">
                      Passionnés par notre région, nous partageons avec plaisir nos bonnes adresses, 
                      nos coups de cœur et nos conseils pour découvrir les trésors cachés du Tarn.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="table-dhotes" className="py-20 bg-accent/5 border-y border-accent/20">
          <div className="container">
            <div className="max-w-4xl mx-auto space-y-12">
              <div className="text-center space-y-6">
                <div className="w-16 h-16 mx-auto rounded-full bg-accent/10 flex items-center justify-center">
                  <UtensilsCrossed className="h-9 w-9 text-accent" />
                </div>
                <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground">
                  Notre table d'hôtes : saveurs du terroir tarnais
                </h2>
                <p className="text-xl text-muted-foreground leading-relaxed">
                  Une expérience culinaire authentique au cœur du terroir tarnais
                </p>
              </div>

              <div className="bg-background rounded-lg p-8 md:p-12 space-y-8 border border-border shadow-sm">
                <div className="text-center space-y-4">
                  <div className="inline-block">
                    <div className="text-5xl md:text-6xl font-serif font-bold text-primary">
                      30 €
                    </div>
                    <div className="text-muted-foreground text-sm mt-2">par personne</div>
                  </div>
                </div>

                <div className="space-y-6">
                  <div className="space-y-3">
                    <h3 className="font-serif text-xl font-semibold text-foreground">Notre philosophie</h3>
                    <p className="text-muted-foreground leading-relaxed">
                      Nous proposons un <strong className="text-foreground">menu unique</strong> élaboré avec soin à partir de 
                      produits locaux et de saison. Notre table célèbre les saveurs du terroir 
                      tarnais et les savoir-faire traditionnels.
                    </p>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6 pt-4">
                    <div className="space-y-2">
                      <h4 className="font-serif font-semibold text-lg text-foreground">Inclus</h4>
                      <ul className="space-y-2 text-muted-foreground">
                        <li className="flex items-start gap-2">
                          <span className="text-accent mt-1">•</span>
                          <span>Menu complet en 4 services</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <span className="text-accent mt-1">•</span>
                          <span>1 verre de vin de Gaillac</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <span className="text-accent mt-1">•</span>
                          <span>Produits frais et locaux</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <span className="text-accent mt-1">•</span>
                          <span>Ambiance conviviale et chaleureuse</span>
                        </li>
                      </ul>
                    </div>

                    <div className="space-y-2">
                      <h4 className="font-serif font-semibold text-lg text-foreground">Modalités</h4>
                      <ul className="space-y-2 text-muted-foreground">
                        <li className="flex items-start gap-2">
                          <span className="text-accent mt-1">•</span>
                          <span><strong className="text-foreground">Réservation obligatoire</strong> 24h à l'avance</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <span className="text-accent mt-1">•</span>
                          <span>Service uniquement le soir</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <span className="text-accent mt-1">•</span>
                          <span>Table commune ou en chambre selon vos souhaits</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <span className="text-accent mt-1">•</span>
                          <span>Régimes alimentaires : nous consulter</span>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>

                <div className="pt-6 text-center">
                  <Button size="lg" asChild>
                    <Link href="/contact">Réserver votre table</Link>
                  </Button>
                </div>
              </div>

              <div className="text-center text-sm text-muted-foreground italic">
                "La convivialité d'une table d'hôtes alliée à la générosité du terroir tarnais"
              </div>
            </div>
          </div>
        </section>

        <section className="py-16 bg-background">
          <div className="container">
            <div className="max-w-4xl mx-auto text-center space-y-8">
              <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground">
                Prêt à vivre l'expérience Brin de Cocagne ?
              </h2>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" asChild>
                  <Link href="/chambres">Découvrir nos chambres</Link>
                </Button>
                <Button size="lg" variant="outline" asChild>
                  <Link href="/contact">Demander un séjour</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}