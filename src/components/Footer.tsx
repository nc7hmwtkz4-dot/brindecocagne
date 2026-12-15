import Link from "next/link";
import { Facebook, Instagram, Mail, MapPin, Phone } from "lucide-react";
import Image from "next/image";

export function Footer() {
  return (
    <footer className="bg-secondary text-secondary-foreground">
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          <div className="space-y-4">
            <Link href="/" className="inline-flex items-center hover:opacity-80 transition-opacity">
              <Image
                src="/BrindeCocagne_Blanc_fondSans_carre.png"
                alt="Brin de Cocagne"
                width={64}
                height={64}
                className="h-14 w-14 object-contain"
              />
            </Link>
            <p className="text-sm text-secondary-foreground/80 leading-relaxed font-sans">
              Maison d'hôtes de charme dans une ancienne ferme viticole du XIXe siècle, 
              nichée au cœur du vignoble de Gaillac.
            </p>
          </div>

          <div className="space-y-3">
            <h3 className="font-serif text-base font-semibold">Navigation</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/" className="text-secondary-foreground/80 hover:text-secondary-foreground transition-colors">
                  Accueil
                </Link>
              </li>
              <li>
                <Link href="/la-maison" className="text-secondary-foreground/80 hover:text-secondary-foreground transition-colors">
                  La Maison
                </Link>
              </li>
              <li>
                <Link href="/chambres" className="text-secondary-foreground/80 hover:text-secondary-foreground transition-colors">
                  Les Chambres
                </Link>
              </li>
              <li>
                <Link href="/la-region" className="text-secondary-foreground/80 hover:text-secondary-foreground transition-colors">
                  La Région
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-secondary-foreground/80 hover:text-secondary-foreground transition-colors">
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
                <a href="tel:+33000000000" className="text-secondary-foreground/80 hover:text-secondary-foreground transition-colors">
                  +33 (0)X XX XX XX XX
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 flex-shrink-0" />
                <a href="mailto:contact@brindecocagne.com" className="text-secondary-foreground/80 hover:text-secondary-foreground transition-colors">
                  contact@brindecocagne.com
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
                className="text-secondary-foreground/80 hover:text-secondary-foreground transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="h-5 w-5" />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-secondary-foreground/80 hover:text-secondary-foreground transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="h-5 w-5" />
              </a>
            </div>
            <div className="pt-4 space-y-2">
              <h4 className="font-serif text-sm font-semibold">Informations légales</h4>
              <ul className="space-y-1 text-xs">
                <li>
                  <Link href="/mentions-legales" className="text-secondary-foreground/80 hover:text-secondary-foreground transition-colors">
                    Mentions légales
                  </Link>
                </li>
                <li>
                  <Link href="/confidentialite" className="text-secondary-foreground/80 hover:text-secondary-foreground transition-colors">
                    Politique de confidentialité
                  </Link>
                </li>
                <li>
                  <Link href="/conditions" className="text-secondary-foreground/80 hover:text-secondary-foreground transition-colors">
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