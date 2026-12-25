import Link from "next/link";
import { Facebook, Instagram, Mail, MapPin, Phone } from "lucide-react";
import Image from "next/image";

export function Footer() {
  return (
    <footer className="bg-secondary text-secondary-foreground">
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          <div className="space-y-4">
            <Link href="/" className="inline-flex items-center hover:opacity-80 transition-opacity duration-300">
              <Image
                src="/BrindeCocagne_Blanc_fondSans_carre.png"
                alt="Brin de Cocagne"
                width={64}
                height={64}
                className="h-14 w-14 object-contain"
              />
            </Link>
            <p className="text-sm text-secondary-foreground/80 leading-relaxed font-sans">
              Brin de Cocagne vous accueille à Fénols, entre Albi et Gaillac, dans une
              ancienne ferme viticole du XIXe siècle. Cinq chambres d'hôtes de charme,
              un parc arboré de 2 hectares et une table d'hôtes au cœur du Pays de Cocagne.
            </p>
          </div>

          <div className="space-y-3">
            <h3 className="font-serif text-base font-semibold">Navigation</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/" className="text-secondary-foreground/80 hover:text-secondary-foreground transition-colors duration-300">
                  Accueil
                </Link>
              </li>
              <li>
                <Link href="/la-maison" className="text-secondary-foreground/80 hover:text-secondary-foreground transition-colors duration-300">
                  La Maison
                </Link>
              </li>
              <li>
                <Link href="/les-chambres" className="text-secondary-foreground/80 hover:text-secondary-foreground transition-colors duration-300">
                  Les Chambres
                </Link>
              </li>
              <li>
                <Link href="/la-region" className="text-secondary-foreground/80 hover:text-secondary-foreground transition-colors duration-300">
                  La Région
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-secondary-foreground/80 hover:text-secondary-foreground transition-colors duration-300">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <h3 className="font-serif text-base font-semibold">Contact</h3>
            <ul className="space-y-2 text-sm">
              <li className="flex items-start gap-2">
                <MapPin className="h-4 w-4 mt-1 flex-shrink-0" />
                <span className="text-secondary-foreground/80">
                  Fénols<br />
                  81600 Tarn<br />
                  Entre Albi et Gaillac
                </span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 flex-shrink-0" />
                <a href="tel:+33563554218" className="text-secondary-foreground/80 hover:text-secondary-foreground transition-colors duration-300">
                  +33 5 63 55 42 18
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 flex-shrink-0" />
                <a href="mailto:contact@brindecocagne.fr" className="text-secondary-foreground/80 hover:text-secondary-foreground transition-colors duration-300">
                  contact@brindecocagne.fr
                </a>
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <h3 className="font-serif text-base font-semibold">Suivez-nous</h3>
            <div className="flex gap-4">
              <a
                href="https://www.facebook.com/profile.php?id=61597426495880"
                target="_blank"
                rel="noopener noreferrer"
                className="text-secondary-foreground/80 hover:text-secondary-foreground hover:scale-110 transition-all duration-300 inline-block"
                aria-label="Facebook"
              >
                <Facebook className="h-5 w-5" />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-secondary-foreground/80 hover:text-secondary-foreground hover:scale-110 transition-all duration-300 inline-block"
                aria-label="Instagram"
              >
                <Instagram className="h-5 w-5" />
              </a>
            </div>
            <div className="pt-4 space-y-2">
              <h4 className="font-serif text-sm font-semibold">Informations légales</h4>
              <ul className="space-y-1 text-xs">
                <li>
                  <Link href="/mentions-legales" className="text-secondary-foreground/80 hover:text-secondary-foreground transition-colors duration-300">
                    Mentions légales
                  </Link>
                </li>
                <li>
                  <Link href="/confidentialite" className="text-secondary-foreground/80 hover:text-secondary-foreground transition-colors duration-300">
                    Politique de confidentialité
                  </Link>
                </li>
                <li>
                  <Link href="/conditions" className="text-secondary-foreground/80 hover:text-secondary-foreground transition-colors duration-300">
                    Conditions de réservation
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-secondary-foreground/20 text-center text-xs text-secondary-foreground/60">
          <p>© {new Date().getFullYear()} Brin de Cocagne. Tous droits réservés.</p>
        </div>
      </div>
    </footer>
  );
}