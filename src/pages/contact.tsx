"use client";

import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { CalendarIcon, Mail, MapPin, Phone } from "lucide-react";
import { useState } from "react";
import { format } from "date-fns";
import { fr } from "date-fns/locale";
import { SEO } from "@/components/SEO";
import { cn } from "@/lib/utils";
import Link from "next/link";
import Head from "next/head";

const faqItems = [
  {
    question: "Le petit-déjeuner est-il inclus ?",
    answer: "Oui, le petit-déjeuner est inclus dans le tarif de la nuitée et servi entre 8h30 et 10h00.",
  },
  {
    question: "Comment réserver la table d'hôtes ?",
    answer: "La table d'hôtes (30 € / couvert) doit être réservée 24h à l'avance. Indiquez-le lors de votre demande de séjour.",
  },
  {
    question: "Acceptez-vous les animaux ?",
    answer: "Merci de nous contacter directement pour toute demande concernant les animaux de compagnie.",
  },
  {
    question: "La piscine est-elle chauffée ?",
    answer: "Notre piscine 8x4 m est disponible selon la saison. Renseignez-vous lors de votre réservation.",
  },
  {
    question: "Y a-t-il un parking ?",
    answer: "Oui, un parking gratuit est disponible sur place pour nos hôtes.",
  },
  {
    question: "Quelle est votre politique d'annulation ?",
    answer: "Consultez nos conditions de réservation sur la page dédiée pour plus de détails.",
  },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqItems.map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.answer,
    },
  })),
};

export default function ContactPage() {
  const [arriveDate, setArriveDate] = useState<Date>();
  const [departDate, setDepartDate] = useState<Date>();
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <>
      <SEO 
        title="Contact - Brin de Cocagne | Fénols (81600), Tarn"
        description="Contactez Brin de Cocagne, maison d'hôtes à Fénols (81600) entre Albi et Gaillac. Demande de séjour, coordonnées, horaires et accès dans le Tarn."
      />
      <Head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
        />
      </Head>
      <Navigation />
      
      <main>
        <section className="py-20 bg-gradient-to-br from-background to-muted/30">
          <div className="container">
            <div className="max-w-4xl mx-auto text-center space-y-6">
              <h1 className="font-serif text-5xl md:text-6xl font-bold text-foreground">
                Contacter et venir à Brin de Cocagne (Fénols, 81600)
              </h1>
              <p className="text-xl text-muted-foreground leading-relaxed">
                Nous serons ravis de vous accueillir pour votre séjour dans le Tarn
              </p>
            </div>
          </div>
        </section>

        <section className="py-16 bg-background">
          <div className="container">
            <div className="max-w-6xl mx-auto grid lg:grid-cols-5 gap-12">
              <div className="lg:col-span-2 space-y-8">
                <div>
                  <h2 className="font-serif text-3xl font-bold text-foreground mb-6">
                    Coordonnées
                  </h2>
                  <div className="space-y-6">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center flex-shrink-0">
                        <MapPin className="h-6 w-6 text-accent" />
                      </div>
                      <div>
                        <h3 className="font-serif text-lg font-semibold text-foreground mb-1">Adresse</h3>
                        <p className="text-muted-foreground">
                          Brin de Cocagne<br />
                          Fénols<br />
                          81600 Gaillac<br />
                          Tarn, Occitanie
                        </p>
                        <Link href="/la-region" className="inline-block text-sm text-accent hover:underline mt-2">
                          Voir le plan d'accès et découvrir la région →
                        </Link>
                      </div>
                    </div>

                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center flex-shrink-0">
                        <Phone className="h-6 w-6 text-accent" />
                      </div>
                      <div>
                        <h3 className="font-serif text-lg font-semibold text-foreground mb-1">Téléphone</h3>
                        <p className="text-muted-foreground">
                          À communiquer lors de votre réservation
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center flex-shrink-0">
                        <Mail className="h-6 w-6 text-accent" />
                      </div>
                      <div>
                        <h3 className="font-serif text-lg font-semibold text-foreground mb-1">Email</h3>
                        <p className="text-muted-foreground">
                          contact@brindecocagne.fr
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-muted/20 rounded-lg p-6 space-y-4">
                  <h3 className="font-serif text-xl font-semibold text-foreground">
                    Horaires d'arrivée / départ
                  </h3>
                  <div className="space-y-2 text-sm text-muted-foreground">
                    <p><strong>Arrivée :</strong> À partir de 17h00</p>
                    <p><strong>Départ :</strong> Avant 11h00</p>
                    <p className="pt-2 italic">
                      Horaires flexibles possibles selon disponibilité. 
                      Merci de nous contacter à l'avance.
                    </p>
                  </div>
                </div>

                <div className="bg-accent/5 border border-accent/20 rounded-lg p-6 space-y-3">
                  <h3 className="font-serif text-lg font-semibold text-foreground">
                    Réponse sous 24-48h
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    Nous nous engageons à vous répondre rapidement. 
                    En cas d'urgence, n'hésitez pas à nous appeler.
                  </p>
                </div>
              </div>

              <div className="lg:col-span-3">
                <div className="bg-muted/10 rounded-lg p-8 md:p-10">
                  <h2 className="font-serif text-3xl font-bold text-foreground mb-2">
                    Demande de réservation
                  </h2>
                  <p className="text-muted-foreground mb-8">
                    Remplissez ce formulaire pour nous faire part de votre demande de séjour. 
                    Nous vous répondrons dans les plus brefs délais. Vous pouvez aussi consulter 
                    le détail de nos{" "}
                    <Link href="/les-chambres" className="underline text-accent hover:text-foreground">
                      chambres
                    </Link>{" "}
                    avant de nous écrire.
                  </p>

                  {submitted && (
                    <div className="bg-accent/10 border border-accent/30 text-foreground rounded-lg p-4 mb-6">
                      <p className="font-semibold">Merci pour votre demande !</p>
                      <p className="text-sm mt-1">Nous vous répondrons dans les 24-48h.</p>
                    </div>
                  )}

                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label htmlFor="prenom">Prénom *</Label>
                        <Input 
                          id="prenom" 
                          name="prenom" 
                          required 
                          placeholder="Votre prénom"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="nom">Nom *</Label>
                        <Input 
                          id="nom" 
                          name="nom" 
                          required 
                          placeholder="Votre nom"
                        />
                      </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label htmlFor="email">Email *</Label>
                        <Input 
                          id="email" 
                          name="email" 
                          type="email" 
                          required 
                          placeholder="votre@email.com"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="telephone">Téléphone *</Label>
                        <Input 
                          id="telephone" 
                          name="telephone" 
                          type="tel" 
                          required 
                          placeholder="+33 6 12 34 56 78"
                        />
                      </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label>Date d'arrivée *</Label>
                        <Popover>
                          <PopoverTrigger asChild>
                            <Button
                              variant="outline"
                              className={cn(
                                "w-full justify-start text-left font-normal",
                                !arriveDate && "text-muted-foreground"
                              )}
                            >
                              <CalendarIcon className="mr-2 h-4 w-4" />
                              {arriveDate ? (
                                format(arriveDate, "PPP", { locale: fr })
                              ) : (
                                "Sélectionner une date"
                              )}
                            </Button>
                          </PopoverTrigger>
                          <PopoverContent className="w-auto p-0" align="start">
                            <Calendar
                              mode="single"
                              selected={arriveDate}
                              onSelect={setArriveDate}
                              disabled={(date) => date < new Date()}
                              initialFocus
                            />
                          </PopoverContent>
                        </Popover>
                      </div>

                      <div className="space-y-2">
                        <Label>Date de départ *</Label>
                        <Popover>
                          <PopoverTrigger asChild>
                            <Button
                              variant="outline"
                              className={cn(
                                "w-full justify-start text-left font-normal",
                                !departDate && "text-muted-foreground"
                              )}
                            >
                              <CalendarIcon className="mr-2 h-4 w-4" />
                              {departDate ? (
                                format(departDate, "PPP", { locale: fr })
                              ) : (
                                "Sélectionner une date"
                              )}
                            </Button>
                          </PopoverTrigger>
                          <PopoverContent className="w-auto p-0" align="start">
                            <Calendar
                              mode="single"
                              selected={departDate}
                              onSelect={setDepartDate}
                              disabled={(date) => date < (arriveDate || new Date())}
                              initialFocus
                            />
                          </PopoverContent>
                        </Popover>
                      </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label htmlFor="chambre">Chambre souhaitée</Label>
                        <Select name="chambre">
                          <SelectTrigger>
                            <SelectValue placeholder="Choisir une chambre" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="lapeyrouse">Lapérouse (2 pax)</SelectItem>
                            <SelectItem value="safran">Safran (2-3 pax)</SelectItem>
                            <SelectItem value="toulouse-lautrec">Toulouse-Lautrec (2 pax)</SelectItem>
                            <SelectItem value="occitane">Occitane (2 pax)</SelectItem>
                            <SelectItem value="barbey">Barbey d'Aurevilly (2 pax)</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="personnes">Nombre de personnes *</Label>
                        <Select name="personnes" required>
                          <SelectTrigger>
                            <SelectValue placeholder="Nombre de personnes" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="1">1 personne</SelectItem>
                            <SelectItem value="2">2 personnes</SelectItem>
                            <SelectItem value="3">3 personnes</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="table-hotes">Table d'hôtes (30 € / couvert)</Label>
                      <Select name="table-hotes">
                        <SelectTrigger>
                          <SelectValue placeholder="Souhaitez-vous réserver la table d'hôtes ?" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="non">Non, petit-déjeuner uniquement</SelectItem>
                          <SelectItem value="1-soir">Oui, 1 soir</SelectItem>
                          <SelectItem value="plusieurs">Oui, plusieurs soirs (préciser ci-dessous)</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="message">Message / Demandes particulières</Label>
                      <Textarea 
                        id="message" 
                        name="message"
                        rows={5}
                        placeholder="Parlez-nous de votre séjour, posez vos questions, mentionnez vos demandes particulières..."
                      />
                    </div>

                    <div className="text-xs text-muted-foreground">
                      * Champs obligatoires. En soumettant ce formulaire, vous acceptez notre{" "}
                      <Link href="/politique-confidentialite" className="underline hover:text-foreground">
                        politique de confidentialité
                      </Link>.
                    </div>

                    <Button 
                      type="submit" 
                      size="lg" 
                      className="w-full md:w-auto"
                    >
                      Envoyer ma demande
                    </Button>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="py-16 bg-muted/20">
          <div className="container">
            <div className="max-w-4xl mx-auto space-y-8">
              <div className="text-center space-y-4">
                <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground">
                  Questions fréquentes
                </h2>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div className="bg-background rounded-lg p-6 space-y-3">
                  <h3 className="font-serif text-lg font-semibold text-foreground">
                    Le petit-déjeuner est-il inclus ?
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    Oui, le petit-déjeuner est inclus dans le tarif de la nuitée 
                    et servi entre 8h30 et 10h00.
                  </p>
                </div>

                <div className="bg-background rounded-lg p-6 space-y-3">
                  <h3 className="font-serif text-lg font-semibold text-foreground">
                    Comment réserver la table d'hôtes ?
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    La table d'hôtes (30 € / couvert) doit être réservée 24h à l'avance. 
                    Indiquez-le lors de votre demande de séjour.
                  </p>
                </div>

                <div className="bg-background rounded-lg p-6 space-y-3">
                  <h3 className="font-serif text-lg font-semibold text-foreground">
                    Acceptez-vous les animaux ?
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    Merci de nous contacter directement pour toute demande concernant 
                    les animaux de compagnie.
                  </p>
                </div>

                <div className="bg-background rounded-lg p-6 space-y-3">
                  <h3 className="font-serif text-lg font-semibold text-foreground">
                    La piscine est-elle chauffée ?
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    Notre piscine 8x4 m est disponible selon la saison. 
                    Renseignez-vous lors de votre réservation.
                  </p>
                </div>

                <div className="bg-background rounded-lg p-6 space-y-3">
                  <h3 className="font-serif text-lg font-semibold text-foreground">
                    Y a-t-il un parking ?
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    Oui, un parking gratuit est disponible sur place pour nos hôtes.
                  </p>
                </div>

                <div className="bg-background rounded-lg p-6 space-y-3">
                  <h3 className="font-serif text-lg font-semibold text-foreground">
                    Quelle est votre politique d'annulation ?
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    Consultez nos{" "}
                    <Link href="/conditions-reservation" className="underline hover:text-foreground">
                      conditions de réservation
                    </Link>{" "}
                    pour plus de détails.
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