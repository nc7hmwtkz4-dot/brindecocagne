"use client";

import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import Link from "next/link";
import { MapPin, Wine, Church, Palette, Bike, Footprints, TreePine, Grape, Castle, Mountain } from "lucide-react";
import { SEO } from "@/components/SEO";

const discoveries = [
  {
    icon: Wine,
    title: "Vignoble de Gaillac",
    description: "À quelques kilomètres, découvrez l'un des plus anciens vignobles de France avec ses caves, domaines et dégustations. L'AOC Gaillac offre une palette de vins remarquables."
  },
  {
    icon: Church,
    title: "Albi et sa cathédrale",
    description: "Ville d'art et d'histoire classée UNESCO, Albi abrite la majestueuse cathédrale Sainte-Cécile et le musée Toulouse-Lautrec. À 20 minutes de Brin de Cocagne."
  },
  {
    icon: Castle,
    title: "Villages de charme",
    description: "Cordes-sur-Ciel, Castelnau-de-Montmiral, Puycelsi... Partez à la découverte des bastides et villages perchés qui font la renommée du Tarn."
  },
  {
    icon: Palette,
    title: "Patrimoine et culture",
    description: "Musées, galeries d'art, ateliers d'artisans, marchés traditionnels... Le Tarn est un territoire vivant où la culture occitane se perpétue."
  }
];

const activities = [
  {
    icon: Footprints,
    title: "Randonnées pédestres",
    description: "De nombreux sentiers balisés sillonnent la campagne tarnaise. Circuits courts ou grandes randonnées, à pied ou en trail, pour tous les niveaux."
  },
  {
    icon: Bike,
    title: "Vélo et VTT",
    description: "Parcours cyclables sur routes tranquilles ou chemins forestiers. Location de vélos possible à Gaillac et Albi. Itinéraires balisés à proximité."
  },
  {
    icon: Grape,
    title: "Œnotourisme",
    description: "Visites de caves, dégustations commentées, rencontres avec les vignerons... Plongez dans l'univers des vins de Gaillac et découvrez le terroir local."
  },
  {
    icon: TreePine,
    title: "Nature et détente",
    description: "Baignades en rivière, bases de loisirs, parcs naturels... Le Tarn offre de multiples occasions de se ressourcer au grand air."
  }
];

export default function LaRegionPage() {
  return (
    <>
      <SEO 
        title="La Région - Brin de Cocagne"
        description="Découvrez le Tarn entre Albi et Gaillac : vignobles, villages de charme, patrimoine UNESCO, randonnées et activités nature."
      />
      <Navigation />
      
      <main>
        <section className="py-20 bg-gradient-to-br from-background to-muted/30">
          <div className="container">
            <div className="max-w-4xl mx-auto text-center space-y-6">
              <h1 className="font-serif text-5xl md:text-6xl font-bold text-foreground">
                La Région
              </h1>
              <p className="text-xl text-muted-foreground leading-relaxed">
                Entre Albi et Gaillac, au cœur du Tarn, un territoire riche en patrimoine,
                vignobles et paysages préservés
              </p>
            </div>
          </div>
        </section>

        <section className="py-16 bg-background">
          <div className="container">
            <div className="max-w-6xl mx-auto">
              <Tabs defaultValue="decouvrir" className="w-full">
                <TabsList className="grid w-full max-w-md mx-auto grid-cols-2 mb-12">
                  <TabsTrigger value="decouvrir" className="text-base">
                    Découvrir
                  </TabsTrigger>
                  <TabsTrigger value="activite" className="text-base">
                    Activité
                  </TabsTrigger>
                </TabsList>

                <TabsContent value="decouvrir" className="space-y-12">
                  <div className="prose prose-lg max-w-none text-center mb-12">
                    <p className="text-muted-foreground leading-relaxed text-lg">
                      Le Tarn est une terre d'histoire et de traditions. Entre vignes séculaires,
                      bastides médiévales et patrimoine UNESCO, chaque village raconte une histoire.
                      Fénols, où se trouve Brin de Cocagne, est idéalement situé pour rayonner
                      dans toute la région.
                    </p>
                  </div>

                  <div className="grid md:grid-cols-2 gap-8">
                    {discoveries.map((item, index) => (
                      <div 
                        key={index}
                        className="bg-muted/20 rounded-lg p-8 space-y-4 hover:bg-muted/30 transition-colors"
                      >
                        <div className="w-14 h-14 rounded-full bg-accent/10 flex items-center justify-center">
                          <item.icon className="h-7 w-7 text-accent" />
                        </div>
                        <h3 className="font-serif text-2xl font-semibold text-foreground">
                          {item.title}
                        </h3>
                        <p className="text-muted-foreground leading-relaxed">
                          {item.description}
                        </p>
                      </div>
                    ))}
                  </div>

                  <div className="bg-muted/20 rounded-lg p-8 md:p-12 space-y-6">
                    <h3 className="font-serif text-2xl md:text-3xl font-semibold text-foreground text-center">
                      Villages et sites incontournables
                    </h3>
                    <div className="grid md:grid-cols-3 gap-6">
                      <div className="space-y-2">
                        <h4 className="font-serif text-lg font-semibold text-foreground">Cordes-sur-Ciel</h4>
                        <p className="text-sm text-muted-foreground">Cité médiévale perchée, l'un des Plus Beaux Villages de France</p>
                      </div>
                      <div className="space-y-2">
                        <h4 className="font-serif text-lg font-semibold text-foreground">Castelnau-de-Montmiral</h4>
                        <p className="text-sm text-muted-foreground">Bastide du XIIIe siècle avec sa place à couverts</p>
                      </div>
                      <div className="space-y-2">
                        <h4 className="font-serif text-lg font-semibold text-foreground">Puycelsi</h4>
                        <p className="text-sm text-muted-foreground">Village fortifié dominant la forêt de Grésigne</p>
                      </div>
                      <div className="space-y-2">
                        <h4 className="font-serif text-lg font-semibold text-foreground">Abbaye Saint-Michel</h4>
                        <p className="text-sm text-muted-foreground">Joyau roman à Gaillac</p>
                      </div>
                      <div className="space-y-2">
                        <h4 className="font-serif text-lg font-semibold text-foreground">Jardins de la Berbie</h4>
                        <p className="text-sm text-muted-foreground">Jardins du palais épiscopal à Albi</p>
                      </div>
                      <div className="space-y-2">
                        <h4 className="font-serif text-lg font-semibold text-foreground">Lisle-sur-Tarn</h4>
                        <p className="text-sm text-muted-foreground">Bastide aux maisons à colombages</p>
                      </div>
                    </div>
                  </div>
                </TabsContent>

                <TabsContent value="activite" className="space-y-12">
                  <div className="prose prose-lg max-w-none text-center mb-12">
                    <p className="text-muted-foreground leading-relaxed text-lg">
                      Le Tarn se prête à toutes les envies : randonnées dans la campagne vallonnée,
                      balades à vélo sur les petites routes, découvertes œnologiques dans les domaines
                      viticoles, ou simplement farniente au bord de la piscine de Brin de Cocagne.
                    </p>
                  </div>

                  <div className="grid md:grid-cols-2 gap-8">
                    {activities.map((item, index) => (
                      <div 
                        key={index}
                        className="bg-muted/20 rounded-lg p-8 space-y-4 hover:bg-muted/30 transition-colors"
                      >
                        <div className="w-14 h-14 rounded-full bg-accent/10 flex items-center justify-center">
                          <item.icon className="h-7 w-7 text-accent" />
                        </div>
                        <h3 className="font-serif text-2xl font-semibold text-foreground">
                          {item.title}
                        </h3>
                        <p className="text-muted-foreground leading-relaxed">
                          {item.description}
                        </p>
                      </div>
                    ))}
                  </div>

                  <div className="bg-accent/5 border border-accent/20 rounded-lg p-8 md:p-12 space-y-6">
                    <h3 className="font-serif text-2xl md:text-3xl font-semibold text-foreground text-center">
                      Selon les saisons
                    </h3>
                    <div className="grid md:grid-cols-2 gap-8">
                      <div className="space-y-3">
                        <h4 className="font-serif text-lg font-semibold text-foreground">Printemps & Été</h4>
                        <ul className="space-y-2 text-sm text-muted-foreground">
                          <li>• Marchés de producteurs (Gaillac, Albi, villages alentours)</li>
                          <li>• Festivals de musique et spectacles en plein air</li>
                          <li>• Fête des vins de Gaillac (début août)</li>
                          <li>• Baignades en rivière et bases de loisirs</li>
                          <li>• Visites guidées des châteaux et jardins</li>
                        </ul>
                      </div>
                      <div className="space-y-3">
                        <h4 className="font-serif text-lg font-semibold text-foreground">Automne & Hiver</h4>
                        <ul className="space-y-2 text-sm text-muted-foreground">
                          <li>• Vendanges et dégustations de vins primeurs</li>
                          <li>• Marchés aux truffes (Lisle-sur-Tarn, Castelnau)</li>
                          <li>• Randonnées dans les forêts aux couleurs d'automne</li>
                          <li>• Marchés de Noël et événements festifs</li>
                          <li>• Découverte gastronomique des spécialités d'hiver</li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </TabsContent>
              </Tabs>
            </div>
          </div>
        </section>

        <section className="py-20 bg-secondary text-secondary-foreground">
          <div className="container">
            <div className="max-w-4xl mx-auto space-y-10">
              <div className="text-center space-y-4">
                <h2 className="font-serif text-3xl md:text-4xl font-bold">
                  Comment venir à Fénols
                </h2>
                <p className="text-secondary-foreground/80 leading-relaxed">
                  Brin de Cocagne se situe à Fénols (81600), entre Albi et Gaillac
                </p>
              </div>

              <div className="grid md:grid-cols-2 gap-8">
                <div className="bg-secondary-foreground/5 rounded-lg p-8 space-y-4">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-full bg-accent/20 flex items-center justify-center flex-shrink-0">
                      <MapPin className="h-6 w-6 text-accent" />
                    </div>
                    <div className="space-y-2">
                      <h3 className="font-serif text-xl font-semibold">Adresse</h3>
                      <p className="text-sm text-secondary-foreground/80">
                        <strong>Brin de Cocagne</strong><br />
                        Fénols<br />
                        81600 Gaillac<br />
                        Tarn, Occitanie
                      </p>
                    </div>
                  </div>
                </div>

                <div className="bg-secondary-foreground/5 rounded-lg p-8 space-y-4">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-full bg-accent/20 flex items-center justify-center flex-shrink-0">
                      <Mountain className="h-6 w-6 text-accent" />
                    </div>
                    <div className="space-y-2">
                      <h3 className="font-serif text-xl font-semibold">Distances</h3>
                      <div className="text-sm text-secondary-foreground/80 space-y-1">
                        <p><strong>Gaillac :</strong> 7 km (10 min)</p>
                        <p><strong>Albi :</strong> 25 km (20 min)</p>
                        <p><strong>Toulouse :</strong> 70 km (1h)</p>
                        <p><strong>Aéroport Toulouse-Blagnac :</strong> 80 km (1h)</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-muted/10 rounded-lg p-8 space-y-4">
                <h3 className="font-serif text-xl font-semibold text-center">En voiture</h3>
                <div className="text-sm text-secondary-foreground/80 space-y-2">
                  <p>
                    <strong>Depuis Toulouse :</strong> A68 direction Albi, sortie Gaillac, puis D999 vers Fénols (environ 1h).
                  </p>
                  <p>
                    <strong>Depuis Albi :</strong> D999 direction Gaillac, traverser Lisle-sur-Tarn, puis Fénols (environ 20 min).
                  </p>
                  <p>
                    <strong>Depuis Montauban :</strong> D999 direction Gaillac via Montauban-de-Luchon (environ 50 min).
                  </p>
                  <p className="pt-2 italic">
                    Coordonnées GPS et itinéraire précis communiqués lors de votre réservation.
                  </p>
                </div>
              </div>

              <div className="text-center pt-6">
                <Button size="lg" variant="outline" className="border-secondary-foreground text-secondary-foreground hover:bg-secondary-foreground hover:text-secondary" asChild>
                  <Link href="/contact">Nous contacter pour plus d'informations</Link>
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