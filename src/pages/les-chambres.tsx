import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import Image from "next/image";
import { Bed, Users, Wifi, Coffee, Tv, Bath, Droplets, Wind, Shield } from "lucide-react";
import { SEO } from "@/components/SEO";

const rooms = [
  {
    id: "lapeyrouse",
    name: "Lapérouse",
    capacity: "2 personnes max.",
    bedding: "1 lit Queen Size (160×200)",
    description: "Chambre élégante et lumineuse offrant une vue apaisante sur le parc arboré. Décoration raffinée alliant authenticité et confort moderne.",
    features: ["Salle de bain privative", "Wifi gratuit", "TV écran plat", "Linge de lit fourni", "Serviettes de toilette", "Sèche-cheveux", "Produits d'accueil"],
    priceLowSeason: "100 € (1 pers.) / 110 € (2 pers.)",
    priceHighSeason: "120 € (1 pers.) / 130 € (2 pers.)",
    images: [
      { src: "/IMG_2349.jpeg", alt: "Chambre d'hôtes Lapérouse avec un grand lit Queen Size et décoration lumineuse" },
      { src: "/IMG_2350.jpeg", alt: "Détail de la décoration raffinée de la chambre Lapérouse" },
      { src: "/IMG_2353.jpeg", alt: "Vue apaisante depuis la chambre Lapérouse" }
    ]
  },
  {
    id: "safran",
    name: "Safran",
    capacity: "3 personnes max.",
    bedding: "1 lit Queen Size (160×200) + 1 lit simple (90×200)",
    description: "Spacieuse et chaleureuse, cette chambre peut accueillir jusqu'à 3 personnes. Idéale pour une famille ou des amis voyageant ensemble.",
    features: ["Salle de bain privative", "Wifi gratuit", "TV écran plat", "Linge de lit fourni", "Serviettes de toilette", "Sèche-cheveux", "Produits d'accueil"],
    priceLowSeason: "100 € (1 pers.) / 110 € (2 pers.) / 120 € (3 pers.)",
    priceHighSeason: "120 € (1 pers.) / 130 € (2 pers.) / 140 € (3 pers.)",
    images: [
      { src: "/Chambre_Safran_1.jpeg", alt: "Spacieuse chambre d'hôtes Safran pour 3 personnes avec lit Queen Size et lit simple" },
      { src: "/IMG_2331.jpeg", alt: "Espace détente chaleureux de la chambre Safran" },
      { src: "/IMG_2333.jpeg", alt: "Salle de bain privative attenante à la chambre Safran" }
    ]
  },
  {
    id: "toulouse-lautrec",
    name: "Toulouse-Lautrec",
    capacity: "2 personnes max.",
    bedding: "1 lit Queen Size (160×200)",
    description: "Un hommage à l'artiste albigeois, cette chambre allie charme bourgeois et touches artistiques contemporaines. Vue dégagée sur le jardin.",
    features: ["Salle de bain privative", "Wifi gratuit", "TV écran plat", "Linge de lit fourni", "Serviettes de toilette", "Sèche-cheveux", "Produits d'accueil"],
    priceLowSeason: "90 € (1 pers.) / 100 € (2 pers.)",
    priceHighSeason: "110 € (1 pers.) / 120 € (2 pers.)",
    images: [
      { src: "/Chambre_Toulouse_2.jpeg", alt: "Chambre d'hôtes Toulouse-Lautrec avec lit Queen Size et touches artistiques" },
      { src: "/IMG_2420.jpeg", alt: "Ambiance bourgeoise de la chambre Toulouse-Lautrec" },
      { src: "/IMG_2363.jpeg", alt: "Vue dégagée sur le jardin depuis la chambre Toulouse-Lautrec" }
    ]
  },
  {
    id: "occitane",
    name: "Occitane",
    capacity: "2 personnes max.",
    bedding: "2 lits simples (90×200)",
    description: "Idéale pour deux amis ou un couple préférant des lits séparés. Ambiance douce et reposante inspirée des couleurs du Sud.",
    features: ["Salle de bain privative", "Wifi gratuit", "TV écran plat", "Linge de lit fourni", "Serviettes de toilette", "Sèche-cheveux", "Produits d'accueil"],
    priceLowSeason: "90 € (1 pers.) / 100 € (2 pers.)",
    priceHighSeason: "110 € (1 pers.) / 120 € (2 pers.)",
    images: [
      { src: "/Chambre_Occitane_1.jpeg", alt: "Chambre d'hôtes Occitane avec deux lits simples séparés" },
      { src: "/IMG_2418.jpeg", alt: "Ambiance douce et reposante aux couleurs du Sud dans la chambre Occitane" },
      { src: "/Chambre_Occitane_2.jpeg", alt: "Détail du mobilier de la chambre Occitane" },
      { src: "/Chambre_Occitane_3.jpeg", alt: "Salle de bain privative de la chambre Occitane" }
    ]
  },
  {
    id: "barbey-daurevilly",
    name: "Barbey d'Aurevilly",
    capacity: "2 personnes max.",
    bedding: "1 lit Queen Size (160×200)",
    description: "Chambre romantique aux teintes délicates, elle offre une atmosphère intimiste et raffinée. Vue sur les cyprès du domaine.",
    features: ["Salle de bain privative", "Wifi gratuit", "TV écran plat", "Linge de lit fourni", "Serviettes de toilette", "Sèche-cheveux", "Produits d'accueil"],
    priceLowSeason: "90 € (1 pers.) / 100 € (2 pers.)",
    priceHighSeason: "110 € (1 pers.) / 120 € (2 pers.)",
    images: [
      { src: "/Chambre_Barbey_1.jpeg", alt: "Chambre d'hôtes romantique Barbey d'Aurevilly avec lit Queen Size" },
      { src: "/Chambre_Barbey_2.jpeg", alt: "Atmosphère intimiste et teintes délicates de la chambre Barbey d'Aurevilly" },
      { src: "/Chambre_Barbey_3.jpeg", alt: "Vue sur les cyprès du domaine depuis la chambre Barbey" }
    ]
  }
];

export default function LesChambresPage() {
  return (
    <>
      <SEO 
        title="Les 5 chambres d'hôtes de Brin de Cocagne | Fénols, Tarn"
        description="Découvrez nos 5 chambres d'hôtes de charme dans le Tarn (Lapérouse, Safran, Toulouse-Lautrec, Occitane, Barbey d'Aurevilly). Capacité 2 à 3 personnes."
      />
      <Navigation />
      
      <main>
        <section className="py-20 bg-gradient-to-br from-background to-muted/30">
          <div className="container">
            <div className="max-w-4xl mx-auto text-center space-y-6">
              <h1 className="font-serif text-5xl md:text-6xl font-bold text-foreground">
                Les 5 chambres d'hôtes de Brin de Cocagne
              </h1>
              <p className="text-xl text-muted-foreground leading-relaxed">
                Cinq chambres d'hôtes élégantes et confortables, chacune avec son caractère
                et sa salle de bain privative
              </p>
            </div>
          </div>
        </section>

        <section className="py-16 bg-background">
          <div className="container">
            <div className="max-w-4xl mx-auto space-y-8">
              <div className="prose prose-lg max-w-none text-center">
                <p className="text-muted-foreground leading-relaxed text-lg">
                  Nos cinq chambres associent l'authenticité d'une bâtisse du XIXe siècle 
                  au confort moderne. Chaque espace a été pensé pour votre bien-être, 
                  avec des équipements de qualité et une décoration soignée qui respecte 
                  le caractère de la maison.
                </p>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-5 gap-4 pt-8">
                <div className="flex flex-col items-center gap-2 text-center">
                  <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center">
                    <Bath className="h-6 w-6 text-accent" />
                  </div>
                  <span className="text-sm text-muted-foreground">Salle de bain privée</span>
                </div>
                <div className="flex flex-col items-center gap-2 text-center">
                  <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center">
                    <Wifi className="h-6 w-6 text-accent" />
                  </div>
                  <span className="text-sm text-muted-foreground">Wifi gratuit</span>
                </div>
                <div className="flex flex-col items-center gap-2 text-center">
                  <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center">
                    <Coffee className="h-6 w-6 text-accent" />
                  </div>
                  <span className="text-sm text-muted-foreground">Petit-déjeuner inclus</span>
                </div>
                <div className="flex flex-col items-center gap-2 text-center">
                  <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center">
                    <Droplets className="h-6 w-6 text-accent" />
                  </div>
                  <span className="text-sm text-muted-foreground">Produits d'accueil</span>
                </div>
                <div className="flex flex-col items-center gap-2 text-center">
                  <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center">
                    <Wind className="h-6 w-6 text-accent" />
                  </div>
                  <span className="text-sm text-muted-foreground">Linge fourni</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {rooms.map((room, index) => (
          <section 
            key={room.id} 
            id={room.id}
            className={`py-20 ${index % 2 === 0 ? 'bg-background' : 'bg-muted/20'}`}
          >
            <div className="container">
              <div className="max-w-6xl mx-auto">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
                  <div className="space-y-6">
                    <div>
                      <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-3">
                        Chambre d'hôtes {room.name} <span className="block text-2xl text-muted-foreground mt-2">({room.capacity})</span>
                      </h2>
                      <div className="flex items-center gap-4 text-muted-foreground mt-4">
                        <div className="flex items-center gap-2">
                          <Users className="h-5 w-5" />
                          <span>{room.capacity}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Bed className="h-5 w-5" />
                          <span>{room.bedding}</span>
                        </div>
                      </div>
                    </div>

                    <p className="text-muted-foreground leading-relaxed text-lg">
                      {room.description}
                    </p>

                    <div className="space-y-4 pt-4">
                      <h3 className="font-serif text-xl font-semibold text-foreground">
                        Équipements et services
                      </h3>
                      <div className="grid grid-cols-2 gap-3">
                        {room.features.map((feature, i) => (
                          <div key={i} className="flex items-start gap-2">
                            <Shield className="h-4 w-4 text-accent mt-1 flex-shrink-0" />
                            <span className="text-sm text-muted-foreground">{feature}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="bg-muted/40 rounded-lg p-6 space-y-4">
                      <h3 className="font-serif text-xl font-semibold text-foreground">
                        Tarifs par nuitée
                      </h3>
                      <div className="space-y-2">
                        <div className="flex justify-between items-center">
                          <span className="text-muted-foreground">Basse saison</span>
                          <span className="font-serif text-2xl font-bold text-foreground">
                            {room.priceLowSeason}
                          </span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-muted-foreground">Haute saison</span>
                          <span className="font-serif text-2xl font-bold text-foreground">
                            {room.priceHighSeason}
                          </span>
                        </div>
                      </div>
                      <div className="pt-2 border-t border-border space-y-2">
                        <p className="text-sm text-muted-foreground">
                          • Petit-déjeuner inclus<br />
                          • Taxe de séjour : 1,10 € / personne / nuit<br />
                          • Table d'hôtes en option : 30 € / personne
                        </p>
                      </div>
                    </div>

                    <div className="pt-4">
                      <Button size="lg" className="w-full md:w-auto" asChild>
                        <Link href="/contact">Réserver cette chambre</Link>
                      </Button>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="space-y-4">
                      {room.images[0].src.startsWith("/placeholder") ? (
                        <>
                          <div className="aspect-[4/3] bg-muted rounded-lg overflow-hidden">
                            <div className="w-full h-full flex items-center justify-center text-muted-foreground">
                              <div className="text-center space-y-2">
                                <Bed className="h-12 w-12 mx-auto opacity-30" />
                                <p className="text-sm">Galerie photos à venir</p>
                              </div>
                            </div>
                          </div>
                          <div className="grid grid-cols-2 gap-4">
                            <div className="aspect-square bg-muted rounded-lg overflow-hidden">
                              <div className="w-full h-full flex items-center justify-center">
                                <Bath className="h-8 w-8 text-muted-foreground opacity-30" />
                              </div>
                            </div>
                            <div className="aspect-square bg-muted rounded-lg overflow-hidden">
                              <div className="w-full h-full flex items-center justify-center">
                                <Tv className="h-8 w-8 text-muted-foreground opacity-30" />
                              </div>
                            </div>
                          </div>
                        </>
                      ) : (
                        <>
                          <div className="relative aspect-[4/3] bg-muted rounded-lg overflow-hidden">
                            <Image
                              src={room.images[0].src}
                              alt={room.images[0].alt}
                              fill
                              className="object-cover"
                              sizes="(max-width: 1024px) 100vw, 50vw"
                              priority={false}
                            />
                          </div>
                          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                            {room.images.slice(1).map((img, i) => (
                              <div key={i} className="relative aspect-square bg-muted rounded-lg overflow-hidden">
                                <Image
                                  src={img.src}
                                  alt={img.alt}
                                  fill
                                  className="object-cover"
                                  sizes="(max-width: 1024px) 50vw, 25vw"
                                />
                              </div>
                            ))}
                          </div>
                        </>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        ))}

        <section className="py-20 bg-muted/20">
          <div className="container">
            <div className="max-w-4xl mx-auto text-center space-y-8">
              <div className="space-y-4">
                <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground">
                  Informations pratiques
                </h2>
                <p className="text-muted-foreground leading-relaxed">
                  Tout ce que vous devez savoir pour préparer votre séjour
                </p>
              </div>

              <div className="grid md:grid-cols-3 gap-6 text-left">
                <div className="bg-background rounded-lg p-6 space-y-3 border border-border">
                  <h3 className="font-serif text-lg font-semibold text-foreground">Arrivée / Départ</h3>
                  <p className="text-sm text-muted-foreground">
                    <strong className="text-foreground">Check-in :</strong> à partir de 17h<br />
                    <strong className="text-foreground">Check-out :</strong> avant 11h
                  </p>
                </div>

                <div className="bg-background rounded-lg p-6 space-y-3 border border-border">
                  <h3 className="font-serif text-lg font-semibold text-foreground">Petit-déjeuner</h3>
                  <p className="text-sm text-muted-foreground">
                    Inclus dans le tarif<br />
                    Service de 8h30 à 10h sur la terrasse ou en salle
                  </p>
                </div>

                <div className="bg-background rounded-lg p-6 space-y-3 border border-border">
                  <h3 className="font-serif text-lg font-semibold text-foreground">Taxe de séjour</h3>
                  <p className="text-sm text-muted-foreground">
                    1,10 € par personne et par nuit<br />
                    À régler sur place
                  </p>
                </div>
              </div>

              <div className="pt-6">
                <Button size="lg" asChild>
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