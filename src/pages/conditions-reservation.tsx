import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { SEO } from "@/components/SEO";
import Link from "next/link";

export default function ConditionsReservationPage() {
  return (
    <>
      <SEO 
        title="Conditions de réservation - Brin de Cocagne"
        description="Conditions générales de réservation et d'annulation de Brin de Cocagne, maison d'hôtes de charme."
      />
      <Navigation />
      
      <main>
        <section className="py-20 bg-gradient-to-br from-background to-muted/30">
          <div className="container">
            <div className="max-w-4xl mx-auto text-center space-y-6">
              <h1 className="font-serif text-5xl md:text-6xl font-bold text-foreground">
                Conditions de réservation
              </h1>
            </div>
          </div>
        </section>

        <section className="py-16 bg-background">
          <div className="container">
            <div className="max-w-4xl mx-auto prose prose-lg">
              <div className="space-y-8 text-foreground">
                <div>
                  <h2 className="font-serif text-2xl font-bold mb-4">Réservation</h2>
                  <p className="text-muted-foreground leading-relaxed">
                    La réservation d'une chambre à Brin de Cocagne implique l'acceptation 
                    sans réserve des présentes conditions générales.
                  </p>
                  <p className="text-muted-foreground leading-relaxed mt-4">
                    Toute réservation est ferme et définitive dès validation par email de 
                    notre part. Un acompte de 30% du montant total du séjour vous sera 
                    demandé pour confirmer votre réservation.
                  </p>
                </div>

                <div>
                  <h2 className="font-serif text-2xl font-bold mb-4">Tarifs</h2>
                  <p className="text-muted-foreground leading-relaxed mb-4">
                    Les tarifs s'entendent par nuitée et par chambre. Ils comprennent :
                  </p>
                  <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                    <li>L'hébergement dans la chambre réservée</li>
                    <li>Le petit-déjeuner (servi entre 8h30 et 10h00)</li>
                    <li>L'accès aux espaces communs (terrasse, jardin, piscine selon saison)</li>
                    <li>Le parking gratuit</li>
                  </ul>
                  <p className="text-muted-foreground leading-relaxed mt-4">
                    <strong>Non compris :</strong>
                  </p>
                  <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                    <li>La taxe de séjour (montant selon réglementation en vigueur)</li>
                    <li>La table d'hôtes (30 € / couvert, sur réservation 24h à l'avance)</li>
                  </ul>
                </div>

                <div>
                  <h2 className="font-serif text-2xl font-bold mb-4">Modalités de paiement</h2>
                  <p className="text-muted-foreground leading-relaxed">
                    <strong>Acompte :</strong> 30% du montant total à la réservation<br />
                    <strong>Solde :</strong> À régler sur place à votre arrivée
                  </p>
                  <p className="text-muted-foreground leading-relaxed mt-4">
                    Moyens de paiement acceptés : espèces, chèque, virement bancaire.
                  </p>
                </div>

                <div>
                  <h2 className="font-serif text-2xl font-bold mb-4">Arrivée et départ</h2>
                  <p className="text-muted-foreground leading-relaxed">
                    <strong>Arrivée :</strong> À partir de 17h00<br />
                    <strong>Départ :</strong> Avant 11h00
                  </p>
                  <p className="text-muted-foreground leading-relaxed mt-4">
                    Des horaires flexibles peuvent être convenus selon les disponibilités. 
                    Merci de nous contacter à l'avance.
                  </p>
                </div>

                <div>
                  <h2 className="font-serif text-2xl font-bold mb-4">Annulation</h2>
                  <p className="text-muted-foreground leading-relaxed mb-4">
                    <strong>Plus de 30 jours avant l'arrivée :</strong>
                  </p>
                  <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                    <li>Remboursement intégral de l'acompte</li>
                  </ul>
                  <p className="text-muted-foreground leading-relaxed mt-4 mb-4">
                    <strong>Entre 30 et 15 jours avant l'arrivée :</strong>
                  </p>
                  <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                    <li>Retenue de 50% de l'acompte versé</li>
                  </ul>
                  <p className="text-muted-foreground leading-relaxed mt-4 mb-4">
                    <strong>Moins de 15 jours avant l'arrivée :</strong>
                  </p>
                  <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                    <li>Retenue de l'intégralité de l'acompte versé</li>
                  </ul>
                  <p className="text-muted-foreground leading-relaxed mt-4">
                    <strong>Non présentation ou départ anticipé :</strong> Le montant total 
                    du séjour reste dû.
                  </p>
                </div>

                <div>
                  <h2 className="font-serif text-2xl font-bold mb-4">Modification</h2>
                  <p className="text-muted-foreground leading-relaxed">
                    Toute modification de réservation est soumise à disponibilité et doit 
                    être confirmée par écrit. Les mêmes conditions d'annulation s'appliquent 
                    en cas de réduction de la durée du séjour.
                  </p>
                </div>

                <div>
                  <h2 className="font-serif text-2xl font-bold mb-4">Responsabilité</h2>
                  <p className="text-muted-foreground leading-relaxed">
                    Les hôtes sont responsables de tout dommage causé aux biens de la maison 
                    d'hôtes pendant leur séjour. Une assurance responsabilité civile est 
                    fortement recommandée.
                  </p>
                  <p className="text-muted-foreground leading-relaxed mt-4">
                    Brin de Cocagne ne pourra être tenu responsable en cas de vol, perte ou 
                    détérioration d'objets personnels pendant le séjour.
                  </p>
                </div>

                <div>
                  <h2 className="font-serif text-2xl font-bold mb-4">Règlement intérieur</h2>
                  <p className="text-muted-foreground leading-relaxed mb-4">
                    Pour le confort de tous :
                  </p>
                  <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                    <li>Respect du calme après 22h00</li>
                    <li>Interdiction de fumer dans les chambres et espaces intérieurs</li>
                    <li>Respect des lieux et du matériel mis à disposition</li>
                    <li>Les animaux sont acceptés sous conditions (nous consulter)</li>
                  </ul>
                </div>

                <div>
                  <h2 className="font-serif text-2xl font-bold mb-4">Force majeure</h2>
                  <p className="text-muted-foreground leading-relaxed">
                    En cas de force majeure empêchant la réalisation du séjour (catastrophe 
                    naturelle, pandémie, impossibilité d'accès, etc.), Brin de Cocagne 
                    s'engage à proposer des dates de report ou un avoir valable 12 mois.
                  </p>
                </div>

                <div>
                  <h2 className="font-serif text-2xl font-bold mb-4">Données personnelles</h2>
                  <p className="text-muted-foreground leading-relaxed">
                    Les informations recueillies lors de votre réservation sont nécessaires 
                    à la gestion de votre séjour. Elles sont traitées conformément à notre{" "}
                    <Link href="/politique-confidentialite" className="text-accent hover:underline">
                      politique de confidentialité
                    </Link>.
                  </p>
                </div>

                <div>
                  <h2 className="font-serif text-2xl font-bold mb-4">Droit applicable</h2>
                  <p className="text-muted-foreground leading-relaxed">
                    Les présentes conditions générales sont soumises au droit français. 
                    En cas de litige, et après recherche d'une solution amiable, les 
                    tribunaux français seront seuls compétents.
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

                <div className="bg-accent/5 border border-accent/20 rounded-lg p-6">
                  <p className="text-sm text-foreground">
                    <strong>Contact :</strong><br />
                    Pour toute question concernant ces conditions, contactez-nous à : 
                    contact@brindecocagne.com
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