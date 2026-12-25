"use client";

import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import Link from "next/link";
import { MapPin, Wine, Church, Palette, Bike, Footprints, TreePine, Grape, Castle, Mountain, Phone, Info, UtensilsCrossed, ShoppingBasket, Sparkles } from "lucide-react";
import { SEO } from "@/components/SEO";

const touristOffices = [
  {
    name: "Office de Tourisme d'Albi",
    address: "42 Rue Mariès, 81000 Albi",
    phone: "05 63 36 36 00",
    website: "albi-tourisme.fr"
  },
  {
    name: "Office de Tourisme de Gaillac",
    subtitle: "La Toscane Occitane",
    address: "Abbaye Saint-Michel, 81600 Gaillac",
    phone: "0805 400 828",
    website: "tourisme-vignoble-bastides.com"
  }
];

const restaurants = [
  { name: "Le Bistroquet", city: "Lagrave", distance: "5 min", phone: "05 63 81 52 40", hours: "Ouvert du mardi au dimanche midi" },
  { name: "La Javanaise", city: "Aiguelèze", distance: "10 min", phone: "05 63 33 02 65", hours: "Ouvert en saison (mai à sept.) 7j/7" },
  { name: "Le Pontié", city: "Albi", distance: "15 min", phone: "05 63 54 14 17", hours: "Ouvert 7j/7 service continu" },
  { name: "Le Clos", city: "Albi", distance: "15 min", phone: "05 63 38 44 26", hours: "Fermé dimanche et lundi" },
  { name: "L'Alchimy", city: "Albi", distance: "15 min", phone: "05 63 76 18 18", hours: "Ouvert 7j/7" },
  { name: "L'Épicurien", city: "Albi", distance: "15 min", phone: "05 63 54 92 84", hours: "Fermé dimanche et lundi" },
  { name: "Le Bruit en Cuisine", city: "Albi", distance: "15 min", phone: "05 63 54 22 47", hours: "Ouvert du mardi au samedi" },
  { name: "La Forge du Vieil Alby", city: "Albi", distance: "15 min", phone: "05 63 54 34 27", hours: "Fermé dimanche et lundi" },
  { name: "Le Blackwood", city: "Albi", distance: "15 min", phone: "05 63 45 42 70", hours: "Ouvert du mardi au samedi soir" },
  { name: "Vigne en Foule", city: "Gaillac", distance: "15 min", phone: "05 63 41 79 08", hours: "Fermé dimanche et lundi" },
  { name: "Le Morgan Grill", city: "Gaillac", distance: "15 min", phone: "05 63 57 28 30", hours: "Ouvert du mardi au dimanche midi" },
  { name: "La Verrerie", city: "Gaillac", distance: "15 min", phone: "05 63 57 09 14", hours: "Fermé dimanche et lundi" },
  { name: "Le Jardin des Lys", city: "Puycelsi", distance: "30 min", phone: "05 63 33 29 19", hours: "Ouvert du jeudi au lundi" },
  { name: "Au Cabanon", city: "Puycelsi", distance: "30 min", phone: "05 63 40 92 64", hours: "Service continu en saison" },
  { name: "Château de Salettes", city: "Cahuzac-sur-Vère", distance: "25 min", phone: "05 63 33 96 22", hours: "Gastronomique — Ouvert 7j/7 en été" },
  { name: "Chez Pigassou", city: "Bruniquel", distance: "35 min", phone: "05 63 67 27 06", hours: "Ouvert du mercredi au dimanche" }
];

const wineDomains = [
  { name: "Domaine de Laubarel", location: "Gaillac", description: "Vins authentiques et accueil familial à quelques minutes de la propriété" },
  { name: "Château de Terride", location: "Puycelsi", description: "Propriété historique nichée dans un cadre naturel majestueux" },
  { name: "Domaine du Moulin Hirissou", location: "Gaillac", description: "Une expression remarquable des terroirs de la rive droite du Tarn" },
  { name: "Domaine d'Escausses – Château l'Enclos des Roses", location: "Sainte-Croix", description: "Vins d'une grande finesse, réputés pour leur élevage maîtrisé" },
  { name: "Domaine Rotier", location: "Cadalen", description: "Référence du vignoble gaillacois, pionnier de la culture biologique et biodynamique" }
];

export default function LaRegionPage() {
  return (
    <>
      <SEO 
        title="Découvrir le Tarn : Albi, Gaillac et le Pays de Cocagne | Brin de Cocagne"
        description="Explorez le Tarn depuis notre maison d'hôtes à Fénols. Découvrez la Cité Épiscopale d'Albi, le vignoble de Gaillac, les bastides médiévales et la gastronomie locale."
      />
      <Navigation />
      
      <main>
        <section className="py-20 bg-gradient-to-br from-background to-muted/30">
          <div className="container">
            <div className="max-w-4xl mx-auto text-center space-y-6">
              <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-foreground">
                Découvrir le Tarn : Albi, Gaillac et le Pays de Cocagne
              </h1>
              <p className="text-xl text-muted-foreground leading-relaxed">
                Entre Albi et Gaillac, au cœur du Tarn, un territoire riche en patrimoine,
                vignobles d'exception et paysages préservés
              </p>
            </div>
          </div>
        </section>

        <section className="py-16 bg-background">
          <div className="container">
            <div className="max-w-6xl mx-auto">
              <Tabs defaultValue="decouvrir" className="w-full">
                <TabsList className="grid w-full max-w-2xl mx-auto grid-cols-3 mb-12">
                  <TabsTrigger value="decouvrir" className="text-sm md:text-base">
                    Découvrir
                  </TabsTrigger>
                  <TabsTrigger value="activite" className="text-sm md:text-base">
                    Activités
                  </TabsTrigger>
                  <TabsTrigger value="terroir" className="text-sm md:text-base">
                    Terroir & Saveurs
                  </TabsTrigger>
                </TabsList>

                <TabsContent value="decouvrir" forceMount className="space-y-12 data-[state=inactive]:hidden">
                  <div className="prose prose-lg max-w-none text-center mb-12">
                    <p className="text-muted-foreground leading-relaxed text-lg">
                      Le Tarn est une terre d'histoire et de traditions. Entre vignes séculaires,
                      bastides médiévales et patrimoine UNESCO, chaque village raconte une histoire.
                    </p>
                  </div>

                  <div className="rounded-lg overflow-hidden relative h-64 md:h-80 w-full mb-12 shadow-sm">
                    <img 
                      src="/generated/region-albi.png" 
                      alt="Vue panoramique de la Cité Épiscopale d'Albi avec la cathédrale Sainte-Cécile en briques rouges dominant la rivière du Tarn, symbole du patrimoine mondial UNESCO" 
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <div className="bg-muted/20 rounded-lg p-8 md:p-12 space-y-6">
                    <div className="flex items-center gap-3 justify-center">
                      <Info className="h-6 w-6 text-accent" />
                      <h3 className="font-serif text-2xl font-semibold text-foreground">
                        Offices de Tourisme
                      </h3>
                    </div>
                    <div className="grid md:grid-cols-2 gap-6">
                      {touristOffices.map((office, index) => (
                        <div key={index} className="bg-background rounded-lg p-6 space-y-2 border border-border">
                          <h4 className="font-serif text-lg font-semibold text-foreground">{office.name}</h4>
                          {office.subtitle && <p className="text-sm text-muted-foreground italic">{office.subtitle}</p>}
                          <p className="text-sm text-muted-foreground">{office.address}</p>
                          <p className="text-sm"><Phone className="h-3 w-3 inline mr-1" /><a href={`tel:${office.phone.replace(/\s/g, '')}`} className="text-accent hover:underline">{office.phone}</a></p>
                          <p className="text-sm text-muted-foreground">{office.website}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-8">
                    <div className="text-center">
                      <h3 className="font-serif text-3xl font-semibold text-foreground mb-2">
                        Les incontournables entre Albi & Gaillac
                      </h3>
                    </div>

                    <div className="bg-accent/5 border border-accent/20 rounded-lg p-8 space-y-4">
                      <div className="flex items-start gap-4">
                        <Church className="h-8 w-8 text-accent flex-shrink-0 mt-1" />
                        <div className="space-y-2">
                          <h4 className="font-serif text-xl font-semibold text-foreground">La Cité Épiscopale d'Albi</h4>
                          <p className="text-sm text-muted-foreground italic">Classée au Patrimoine Mondial de l'UNESCO</p>
                          <ul className="space-y-2 text-sm text-muted-foreground">
                            <li><strong>Cathédrale Sainte-Cécile :</strong> La plus grande cathédrale de brique au monde, chef-d'œuvre du gothique méridional.</li>
                            <li><strong>Palais de la Berbie :</strong> Ancien palais des évêques abritant le prestigieux musée Toulouse-Lautrec et ses jardins remarquables surplombant le Tarn.</li>
                            <li><strong>Pont Vieux & Cloître Saint-Salvi :</strong> Témoins millénaires de l'histoire albigeoise.</li>
                          </ul>
                        </div>
                      </div>
                    </div>

                    <div className="bg-muted/20 rounded-lg p-8 space-y-4">
                      <div className="flex items-start gap-4">
                        <Castle className="h-8 w-8 text-accent flex-shrink-0 mt-1" />
                        <div className="space-y-2">
                          <h4 className="font-serif text-xl font-semibold text-foreground">Le Circuit des Bastides Albigeoises</h4>
                          <ul className="space-y-2 text-sm text-muted-foreground">
                            <li><strong>Cordes-sur-Ciel :</strong> Cité médiévale perchée élue parmi les plus beaux villages de France.</li>
                            <li><strong>Puycelsi, Castelnau-de-Montmiral & Bruniquel :</strong> Villages fortifiés accrochés à leurs pitons rocheux, dominant la forêt de Grésigne.</li>
                          </ul>
                        </div>
                      </div>
                    </div>

                    <div className="bg-accent/5 border border-accent/20 rounded-lg p-8 space-y-4">
                      <div className="flex items-start gap-4">
                        <Wine className="h-8 w-8 text-accent flex-shrink-0 mt-1" />
                        <div className="space-y-2">
                          <h4 className="font-serif text-xl font-semibold text-foreground">Le Vignoble de Gaillac & la Maison des Vins</h4>
                          <p className="text-sm text-muted-foreground">
                            <strong>Maison des Vins de Gaillac :</strong> Située dans le cadre exceptionnel de l'Abbaye Saint-Michel (05 63 57 15 40 — vins-gaillac.com). 
                            Découvrez l'un des plus anciens vignobles de France et ses cépages autochtones (Mauzac, Loin de l'Œil, Braucol, Duras).
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="bg-muted/20 rounded-lg p-8 space-y-4">
                      <div className="flex items-start gap-4">
                        <Palette className="h-8 w-8 text-accent flex-shrink-0 mt-1" />
                        <div className="space-y-3">
                          <h4 className="font-serif text-xl font-semibold text-foreground">Les Musées Culturels & Patrimoniaux</h4>
                          <ul className="grid md:grid-cols-2 gap-2 text-sm text-muted-foreground">
                            <li>• Musée Toulouse-Lautrec (Albi)</li>
                            <li>• Musée Lapérouse (Albi)</li>
                            <li>• Centre d'Art Le Lait (Albi)</li>
                            <li>• Musée de la Mode (Albi)</li>
                            <li>• Musée du Saut du Tarn (Saint-Juéry)</li>
                            <li>• Musée du Vieil Alby (Albi)</li>
                            <li>• Musée Raphaël Cordoba (Albi)</li>
                          </ul>
                        </div>
                      </div>
                    </div>
                  </div>
                </TabsContent>

                <TabsContent value="activite" forceMount className="space-y-12 data-[state=inactive]:hidden">
                  <div className="prose prose-lg max-w-none text-center mb-12">
                    <p className="text-muted-foreground leading-relaxed text-lg">
                      Le Tarn se prête à toutes les envies : randonnées dans la campagne vallonnée,
                      sports nautiques, aventure en pleine nature ou moments de détente absolue.
                    </p>
                  </div>

                  <div className="rounded-lg overflow-hidden relative h-64 md:h-80 w-full mb-12 shadow-sm">
                    <img 
                      src="/generated/region-nature.png" 
                      alt="Paysage vallonné du Tarn, idéal pour les randonnées et les activités de plein air au cœur de la campagne occitane" 
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="bg-muted/20 rounded-lg p-8 space-y-4">
                      <div className="w-14 h-14 rounded-full bg-accent/10 flex items-center justify-center">
                        <Sparkles className="h-7 w-7 text-accent" />
                      </div>
                      <h3 className="font-serif text-xl font-semibold text-foreground">Golf</h3>
                      <ul className="space-y-2 text-sm text-muted-foreground">
                        <li>• Golf d'Aiguelèze à Rivières (9 trous, à 10 min — 05 63 33 08 93)</li>
                        <li>• Golf d'Albi Lasbordes (18 trous, à 15 min — 05 63 54 98 07)</li>
                      </ul>
                    </div>

                    <div className="bg-muted/20 rounded-lg p-8 space-y-4">
                      <div className="w-14 h-14 rounded-full bg-accent/10 flex items-center justify-center">
                        <TreePine className="h-7 w-7 text-accent" />
                      </div>
                      <h3 className="font-serif text-xl font-semibold text-foreground">Nautisme & Rivières</h3>
                      <ul className="space-y-2 text-sm text-muted-foreground">
                        <li>• Promenades en gabarre traditionnelle sur le Tarn au départ d'Albi</li>
                        <li>• Canoë-kayak dans la boucle spectaculaire d'Ambialet (40 min)</li>
                      </ul>
                    </div>

                    <div className="bg-muted/20 rounded-lg p-8 space-y-4">
                      <div className="w-14 h-14 rounded-full bg-accent/10 flex items-center justify-center">
                        <Mountain className="h-7 w-7 text-accent" />
                      </div>
                      <h3 className="font-serif text-xl font-semibold text-foreground">Aventure & Nature</h3>
                      <ul className="space-y-2 text-sm text-muted-foreground">
                        <li>• Parc accrobranche à Cordes-sur-Ciel</li>
                        <li>• Randonnées et chaos rocheux dans le plateau granitique du Sidobre (50 min)</li>
                      </ul>
                    </div>

                    <div className="bg-muted/20 rounded-lg p-8 space-y-4">
                      <div className="w-14 h-14 rounded-full bg-accent/10 flex items-center justify-center">
                        <Footprints className="h-7 w-7 text-accent" />
                      </div>
                      <h3 className="font-serif text-xl font-semibold text-foreground">Randonnées Pédestres</h3>
                      <p className="text-sm text-muted-foreground">
                        De nombreux sentiers balisés sillonnent le Vignoble gaillacois, les Monts de Lacaune, 
                        la Vallée du Tarn, le Ségala, la Montagne Noire et le Pays de Cocagne.
                      </p>
                    </div>

                    <div className="bg-muted/20 rounded-lg p-8 space-y-4">
                      <div className="w-14 h-14 rounded-full bg-accent/10 flex items-center justify-center">
                        <Sparkles className="h-7 w-7 text-accent" />
                      </div>
                      <h3 className="font-serif text-xl font-semibold text-foreground">Sports Mécaniques</h3>
                      <ul className="space-y-2 text-sm text-muted-foreground">
                        <li>• Circuit d'Albi</li>
                        <li>• Piste de Karting du Séquestre</li>
                      </ul>
                    </div>

                    <div className="bg-muted/20 rounded-lg p-8 space-y-4">
                      <div className="w-14 h-14 rounded-full bg-accent/10 flex items-center justify-center">
                        <Sparkles className="h-7 w-7 text-accent" />
                      </div>
                      <h3 className="font-serif text-xl font-semibold text-foreground">Activités Aériennes</h3>
                      <p className="text-sm text-muted-foreground">
                        Vols féeriques en montgolfière au-dessus des bastides avec Atmosph'Air (07 86 45 59 95).
                      </p>
                    </div>

                    <div className="bg-muted/20 rounded-lg p-8 space-y-4">
                      <div className="w-14 h-14 rounded-full bg-accent/10 flex items-center justify-center">
                        <Bike className="h-7 w-7 text-accent" />
                      </div>
                      <h3 className="font-serif text-xl font-semibold text-foreground">Mobilité Douce</h3>
                      <p className="text-sm text-muted-foreground">
                        Location de vélos électriques pour parcourir la voie verte et les vignes au départ de Gaillac 
                        (Stations Bees — 06 70 62 88 36).
                      </p>
                    </div>

                    <div className="bg-accent/5 border border-accent/20 rounded-lg p-8 space-y-4">
                      <div className="w-14 h-14 rounded-full bg-accent/10 flex items-center justify-center">
                        <Sparkles className="h-7 w-7 text-accent" />
                      </div>
                      <h3 className="font-serif text-xl font-semibold text-foreground">Bien-être au Brin de Cocagne</h3>
                      <p className="text-sm text-muted-foreground">
                        Massages relaxants et séances de réflexologie dispensés directement à la maison d'hôtes 
                        sur réservation préalable (Virginie – A Corps'Zen / Florence).
                      </p>
                    </div>
                  </div>
                </TabsContent>

                <TabsContent value="terroir" forceMount className="space-y-12 data-[state=inactive]:hidden">
                  <div className="prose prose-lg max-w-none text-center mb-12">
                    <p className="text-muted-foreground leading-relaxed text-lg">
                      Le Tarn cultive l'art de vivre et la générosité du terroir. 
                      Découvrez ses marchés authentiques, ses tables d'exception et ses vignerons passionnés.
                    </p>
                  </div>

                  <div className="rounded-lg overflow-hidden relative h-64 md:h-80 w-full mb-12 shadow-sm">
                    <img 
                      src="/generated/region-vignoble.png" 
                      alt="Vignes verdoyantes du vignoble millénaire de Gaillac, produisant les vins typiques et authentiques du terroir tarnais" 
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <div className="bg-muted/20 rounded-lg p-8 md:p-12 space-y-8">
                    <div className="flex items-center gap-3 justify-center">
                      <ShoppingBasket className="h-6 w-6 text-accent" />
                      <h3 className="font-serif text-2xl font-semibold text-foreground">
                        Les Marchés Locaux
                      </h3>
                    </div>
                    
                    <div className="grid md:grid-cols-2 gap-8">
                      <div className="space-y-4">
                        <h4 className="font-serif text-xl font-semibold text-foreground">Albi</h4>
                        <ul className="space-y-3 text-sm text-muted-foreground">
                          <li className="flex items-start gap-2">
                            <span className="font-semibold text-foreground min-w-fit">Samedi 7h–13h :</span>
                            <span>Grand marché alimentaire, Place Fernand Pelloutier et Marché Couvert</span>
                          </li>
                          <li className="flex items-start gap-2">
                            <span className="font-semibold text-foreground min-w-fit">Jeudi 16h–20h :</span>
                            <span>Marché des producteurs locaux, Halle du Castelviel</span>
                          </li>
                          <li className="flex items-start gap-2">
                            <span className="font-semibold text-foreground min-w-fit">Mardi 16h–20h :</span>
                            <span>Marché bio, Place Fernand Pelloutier</span>
                          </li>
                          <li className="flex items-start gap-2">
                            <span className="font-semibold text-foreground min-w-fit">Samedi matin :</span>
                            <span>Brocante et puces, Halle du Castelviel</span>
                          </li>
                        </ul>
                      </div>

                      <div className="space-y-4">
                        <h4 className="font-serif text-xl font-semibold text-foreground">Gaillac</h4>
                        <ul className="space-y-3 text-sm text-muted-foreground">
                          <li className="flex items-start gap-2">
                            <span className="font-semibold text-foreground min-w-fit">Vendredi 8h–13h :</span>
                            <span>Grand marché traditionnel, Places Hautpoul, Griffoul et Libération</span>
                          </li>
                          <li className="flex items-start gap-2">
                            <span className="font-semibold text-foreground min-w-fit">Mardi 16h30–19h :</span>
                            <span>Marché bio "Noctambio", Place du Griffoul</span>
                          </li>
                        </ul>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-6">
                    <div className="flex items-center gap-3 justify-center">
                      <UtensilsCrossed className="h-6 w-6 text-accent" />
                      <h3 className="font-serif text-2xl font-semibold text-foreground">
                        Bonnes adresses "Coup de cœur"
                      </h3>
                    </div>
                    <p className="text-center text-sm text-muted-foreground">Restaurants & Bistrots de caractère</p>

                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                      {restaurants.map((resto, index) => (
                        <div key={index} className="bg-background border border-border rounded-lg p-5 space-y-2 hover:bg-muted/10 transition-colors">
                          <h4 className="font-serif text-base font-semibold text-foreground">{resto.name}</h4>
                          <p className="text-xs text-muted-foreground">{resto.city} • {resto.distance}</p>
                          <p className="text-xs">
                            <Phone className="h-3 w-3 inline mr-1" />
                            <a href={`tel:${resto.phone.replace(/\s/g, '')}`} className="text-accent hover:underline">
                              {resto.phone}
                            </a>
                          </p>
                          <p className="text-xs text-muted-foreground italic">{resto.hours}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="bg-accent/5 border border-accent/20 rounded-lg p-8 md:p-12 space-y-6">
                    <div className="flex items-center gap-3 justify-center">
                      <Grape className="h-6 w-6 text-accent" />
                      <h3 className="font-serif text-2xl font-semibold text-foreground">
                        Domaines viticoles "Coup de cœur"
                      </h3>
                    </div>
                    <p className="text-center text-sm text-muted-foreground">
                      Découvrez la richesse des cépages locaux en visitant nos domaines partenaires. 
                      Pensez à vous procurer le <strong>VitiPass</strong> auprès de l'Office de Tourisme de Gaillac 
                      pour bénéficier d'avantages exclusifs.
                    </p>
                    
                    <div className="space-y-4 mt-8">
                      {wineDomains.map((domain, index) => (
                        <div key={index} className="bg-background rounded-lg p-6 border border-border">
                          <h4 className="font-serif text-lg font-semibold text-foreground mb-2">
                            {domain.name}
                          </h4>
                          <p className="text-sm text-muted-foreground mb-1">{domain.location}</p>
                          <p className="text-sm text-muted-foreground italic">{domain.description}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </TabsContent>
              </Tabs>
            </div>
          </div>
        </section>

        <section className="py-20 bg-muted/20">
          <div className="container">
            <div className="max-w-4xl mx-auto space-y-10">
              <div className="text-center space-y-4">
                <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground">
                  Comment venir à Fénols
                </h2>
                <p className="text-muted-foreground leading-relaxed">
                  Brin de Cocagne se situe à Fénols (81600), entre Albi et Gaillac
                </p>
              </div>

              <div className="grid md:grid-cols-2 gap-8">
                <div className="bg-background rounded-lg p-8 space-y-4 border border-border">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center flex-shrink-0">
                      <MapPin className="h-6 w-6 text-accent" />
                    </div>
                    <div className="space-y-2">
                      <h3 className="font-serif text-xl font-semibold text-foreground">Adresse</h3>
                      <p className="text-sm text-muted-foreground">
                        <strong className="text-foreground">Brin de Cocagne</strong><br />
                        Fénols<br />
                        81600 Gaillac<br />
                        Tarn, Occitanie
                      </p>
                    </div>
                  </div>
                </div>

                <div className="bg-background rounded-lg p-8 space-y-4 border border-border">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center flex-shrink-0">
                      <Mountain className="h-6 w-6 text-accent" />
                    </div>
                    <div className="space-y-2">
                      <h3 className="font-serif text-xl font-semibold text-foreground">Distances</h3>
                      <div className="text-sm text-muted-foreground space-y-1">
                        <p><strong className="text-foreground">Gaillac :</strong> 7 km (10 min)</p>
                        <p><strong className="text-foreground">Albi :</strong> 25 km (20 min)</p>
                        <p><strong className="text-foreground">Toulouse :</strong> 70 km (1h)</p>
                        <p><strong className="text-foreground">Aéroport Toulouse-Blagnac :</strong> 80 km (1h)</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-background rounded-lg p-8 space-y-4 border border-border">
                <h3 className="font-serif text-xl font-semibold text-center text-foreground">En voiture</h3>
                <div className="text-sm text-muted-foreground space-y-2">
                  <p>
                    <strong className="text-foreground">Depuis Toulouse :</strong> A68 direction Albi, sortie Gaillac, puis D999 vers Fénols (environ 1h).
                  </p>
                  <p>
                    <strong className="text-foreground">Depuis Albi :</strong> D999 direction Gaillac, traverser Lisle-sur-Tarn, puis Fénols (environ 20 min).
                  </p>
                  <p>
                    <strong className="text-foreground">Depuis Montauban :</strong> D999 direction Gaillac via Montauban-de-Luchon (environ 50 min).
                  </p>
                  <p className="pt-2 italic">
                    Coordonnées GPS et itinéraire précis communiqués lors de votre réservation.
                  </p>
                </div>
              </div>

              <div className="text-center pt-6">
                <Button size="lg" asChild>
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