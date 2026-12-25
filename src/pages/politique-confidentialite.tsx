import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { SEO } from "@/components/SEO";

export default function PolitiqueConfidentialitePage() {
  return (
    <>
      <SEO 
        title="Politique de confidentialité - Brin de Cocagne"
        description="Politique de confidentialité et protection des données personnelles de Brin de Cocagne."
      />
      <Navigation />
      
      <main>
        <section className="py-20 bg-gradient-to-br from-background to-muted/30">
          <div className="container">
            <div className="max-w-4xl mx-auto text-center space-y-6">
              <h1 className="font-serif text-5xl md:text-6xl font-bold text-foreground">
                Politique de confidentialité
              </h1>
            </div>
          </div>
        </section>

        <section className="py-16 bg-background">
          <div className="container">
            <div className="max-w-4xl mx-auto prose prose-lg">
              <div className="space-y-8 text-foreground">
                <div>
                  <h2 className="font-serif text-2xl font-bold mb-4">Introduction</h2>
                  <p className="text-muted-foreground leading-relaxed">
                    Brin de Cocagne accorde une grande importance à la protection de vos 
                    données personnelles. Cette politique de confidentialité vous informe 
                    sur la manière dont nous collectons, utilisons et protégeons vos données 
                    conformément au Règlement Général sur la Protection des Données (RGPD).
                  </p>
                </div>

                <div>
                  <h2 className="font-serif text-2xl font-bold mb-4">Responsable du traitement</h2>
                  <p className="text-muted-foreground leading-relaxed">
                    <strong>Brin de Cocagne</strong><br />
                    Fénols, 81600 Gaillac, France<br />
                    Email : contact@brindecocagne.com
                  </p>
                </div>

                <div>
                  <h2 className="font-serif text-2xl font-bold mb-4">Données collectées</h2>
                  <p className="text-muted-foreground leading-relaxed mb-4">
                    Dans le cadre de vos demandes de réservation et de votre séjour, 
                    nous collectons les données suivantes :
                  </p>
                  <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                    <li>Nom et prénom</li>
                    <li>Adresse email</li>
                    <li>Numéro de téléphone</li>
                    <li>Dates de séjour souhaitées</li>
                    <li>Nombre de personnes</li>
                    <li>Préférences et demandes particulières</li>
                  </ul>
                </div>

                <div>
                  <h2 className="font-serif text-2xl font-bold mb-4">Liste d'attente (pré-ouverture)</h2>
                  <p className="text-muted-foreground leading-relaxed mb-4">
                    Pendant la phase de construction du site, nous proposons aux visiteurs 
                    de laisser leur adresse email afin d'être informés de notre ouverture. 
                    Dans ce cadre :
                  </p>
                  <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                    <li>Seule votre adresse email est collectée, avec votre consentement explicite</li>
                    <li>Cette donnée est utilisée exclusivement pour vous envoyer une notification d'ouverture du site</li>
                    <li>Elle n'est jamais transmise à des tiers ni utilisée à des fins commerciales</li>
                    <li>Elle est conservée jusqu'à l'ouverture officielle du site, puis supprimée dans un délai de 6 mois sauf si vous devenez client</li>
                    <li>Vous pouvez demander sa suppression à tout moment en écrivant à contact@brindecocagne.com</li>
                  </ul>
                </div>

                <div>
                  <h2 className="font-serif text-2xl font-bold mb-4">Finalité du traitement</h2>
                  <p className="text-muted-foreground leading-relaxed mb-4">
                    Vos données personnelles sont collectées et traitées pour :
                  </p>
                  <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                    <li>Traiter et confirmer vos demandes de réservation</li>
                    <li>Gérer votre séjour et assurer les services réservés</li>
                    <li>Vous contacter concernant votre réservation</li>
                    <li>Répondre à vos questions et demandes d'information</li>
                    <li>Respecter nos obligations légales et réglementaires</li>
                  </ul>
                </div>

                <div>
                  <h2 className="font-serif text-2xl font-bold mb-4">Base légale</h2>
                  <p className="text-muted-foreground leading-relaxed">
                    Le traitement de vos données repose sur :
                  </p>
                  <ul className="list-disc pl-6 space-y-2 text-muted-foreground mt-4">
                    <li>L'exécution du contrat de réservation</li>
                    <li>Votre consentement pour certaines communications</li>
                    <li>Le respect de nos obligations légales</li>
                  </ul>
                </div>

                <div>
                  <h2 className="font-serif text-2xl font-bold mb-4">Conservation des données</h2>
                  <p className="text-muted-foreground leading-relaxed">
                    Vos données personnelles sont conservées pendant la durée nécessaire 
                    à la gestion de votre réservation et de votre séjour, puis archivées 
                    conformément aux obligations légales (notamment fiscales et comptables) 
                    pour une durée maximale de 10 ans.
                  </p>
                </div>

                <div>
                  <h2 className="font-serif text-2xl font-bold mb-4">Destinataires des données</h2>
                  <p className="text-muted-foreground leading-relaxed">
                    Vos données personnelles sont destinées exclusivement à Brin de Cocagne 
                    et ne sont pas transmises à des tiers, sauf obligation légale ou pour 
                    l'exécution de prestations liées à votre séjour (paiement, assurance).
                  </p>
                </div>

                <div>
                  <h2 className="font-serif text-2xl font-bold mb-4">Vos droits</h2>
                  <p className="text-muted-foreground leading-relaxed mb-4">
                    Conformément au RGPD, vous disposez des droits suivants :
                  </p>
                  <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                    <li><strong>Droit d'accès :</strong> obtenir une copie de vos données</li>
                    <li><strong>Droit de rectification :</strong> corriger vos données inexactes</li>
                    <li><strong>Droit à l'effacement :</strong> demander la suppression de vos données</li>
                    <li><strong>Droit à la limitation :</strong> restreindre le traitement</li>
                    <li><strong>Droit d'opposition :</strong> vous opposer au traitement</li>
                    <li><strong>Droit à la portabilité :</strong> récupérer vos données dans un format structuré</li>
                  </ul>
                  <p className="text-muted-foreground leading-relaxed mt-4">
                    Pour exercer vos droits, contactez-nous à : contact@brindecocagne.com
                  </p>
                </div>

                <div>
                  <h2 className="font-serif text-2xl font-bold mb-4">Sécurité</h2>
                  <p className="text-muted-foreground leading-relaxed">
                    Nous mettons en œuvre toutes les mesures techniques et organisationnelles 
                    appropriées pour assurer la sécurité et la confidentialité de vos données 
                    personnelles et empêcher leur altération, leur perte ou l'accès de tiers 
                    non autorisés.
                  </p>
                </div>

                <div>
                  <h2 className="font-serif text-2xl font-bold mb-4">Cookies</h2>
                  <p className="text-muted-foreground leading-relaxed">
                    Ce site n'utilise pas de cookies de suivi ou de publicité. Seuls des 
                    cookies techniques strictement nécessaires au fonctionnement du site 
                    peuvent être utilisés (gestion de session, préférences de navigation).
                  </p>
                </div>

                <div>
                  <h2 className="font-serif text-2xl font-bold mb-4">Réclamation</h2>
                  <p className="text-muted-foreground leading-relaxed">
                    Si vous estimez que le traitement de vos données personnelles n'est pas 
                    conforme à la réglementation, vous avez le droit d'introduire une 
                    réclamation auprès de la Commission Nationale de l'Informatique et des 
                    Libertés (CNIL) : <a href="https://www.cnil.fr" target="_blank" rel="noopener noreferrer" className="text-accent hover:underline">www.cnil.fr</a>
                  </p>
                </div>

                <div>
                  <h2 className="font-serif text-2xl font-bold mb-4">Modifications</h2>
                  <p className="text-muted-foreground leading-relaxed">
                    Nous nous réservons le droit de modifier cette politique de confidentialité 
                    à tout moment. La version en vigueur est celle accessible sur cette page.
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