import Link from "next/link";
import { Facebook, Instagram, Mail, MapPin, Phone } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-secondary text-secondary-foreground">
      <div className="container py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 flex items-center justify-center">
                <svg
                  viewBox="0 0 100 100"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-full h-full text-secondary-foreground"
                >
                  <path
                    d="M20 70 Q 20 50, 35 40 L 40 20 L 50 10 L 60 20 L 65 40 Q 80 50, 80 70"
                    stroke="currentColor"
                    strokeWidth="2"
                    fill="none"
                  />
                  <rect x="40" y="40" width="20" height="30" stroke="currentColor" strokeWidth="2" fill="none" />
                  <line x1="15" y1="45" x2="20" y2="35" stroke="currentColor" strokeWidth="1.5" />
                  <line x1="85" y1="45" x2="80" y2="35" stroke="currentColor" strokeWidth="1.5" />
                  <path d="M 10 70 Q 50 65, 90 70" stroke="currentColor" strokeWidth="1.5" fill="none" />
                  <path d="M 15 75 Q 50 70, 85 75" stroke="currentColor" strokeWidth="1.5" fill="none" />
                </svg>
              </div>
              <div className="flex flex-col">
                <span className="font-serif text-base font-semibold tracking-wide uppercase">
                  Brin de Cocagne
                </span>
                <span className="text-xs text-secondary-foreground/80 tracking-widest">
                  Chambres d'hôtes de charme
                </span>
              </div>
            </div>
            <p className="text-sm text-secondary-foreground/80 leading-relaxed">
              Ancienne ferme viticole du XIXe siècle, transformée en maison d'hôtes de charme au cœur du Tarn.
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
                <Link href="/region" className="text-secondary-foreground/80 hover:text-secondary-foreground transition-colors">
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
                href="https://facebook.com"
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