"use client";

import { useState, type FormEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Loader2, Mail, CheckCircle2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { subscribeToWaitlist } from "@/services/waitlistService";
import { SEO } from "@/components/SEO";

export default function ComingSoonPage() {
  const [email, setEmail] = useState("");
  const [consent, setConsent] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubscribed, setIsSubscribed] = useState(false);
  const { toast } = useToast();

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    if (!email.trim()) {
      toast({
        title: "Email requis",
        description: "Merci de renseigner une adresse email valide.",
        variant: "destructive",
      });
      return;
    }

    if (!consent) {
      toast({
        title: "Consentement requis",
        description: "Merci d'accepter la conservation de votre email pour être tenu informé.",
        variant: "destructive",
      });
      return;
    }

    setIsSubmitting(true);
    try {
      await subscribeToWaitlist(email);
      setIsSubscribed(true);
      toast({
        title: "Inscription confirmée !",
        description: "Vous serez informé dès l'ouverture de Brin de Cocagne.",
      });
    } catch (error) {
      toast({
        title: "Erreur",
        description: error instanceof Error ? error.message : "Une erreur est survenue.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <SEO
        title="Brin de Cocagne — Site en construction"
        description="Brin de Cocagne, maison d'hôtes de charme à Fénols dans le Tarn, ouvre bientôt ses portes. Laissez votre email pour être informé de notre ouverture en 2027."
      />
      <div className="min-h-screen bg-background flex flex-col items-center justify-center px-4 py-16">
        <div className="w-full max-w-md text-center space-y-8">
          <div className="flex justify-center">
            <Image
              src="/Logo_Brin_de_Cocagne.jpeg"
              alt="Brin de Cocagne"
              width={200}
              height={70}
              className="h-20 w-auto"
              style={{ mixBlendMode: "multiply" }}
              priority
            />
          </div>

          <div className="space-y-4">
            <h1 className="font-serif text-3xl sm:text-4xl font-bold text-foreground tracking-tight">
              Brin de Cocagne
            </h1>
            <div className="w-16 h-px bg-accent mx-auto" />
            <p className="font-serif text-xl sm:text-2xl text-primary italic">
              Site en construction
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Notre maison d'hôtes de charme, nichée au cœur d'une ancienne ferme
              viticole du XIXe siècle à Fénols, vous ouvrira ses portes en 2027.
            </p>
            <p className="text-sm text-accent font-medium tracking-wide">
              Retrouvez-nous en 2027 !
            </p>
          </div>

          {isSubscribed ? (
            <div className="bg-card border border-border rounded-lg p-6 flex flex-col items-center space-y-3">
              <CheckCircle2 className="h-10 w-10 text-accent" />
              <p className="text-foreground font-medium">
                Merci ! Vous serez prévenu dès notre ouverture.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4 text-left">
              <div className="space-y-2">
                <Label htmlFor="waitlist-email" className="text-foreground">
                  Votre adresse email
                </Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    id="waitlist-email"
                    type="email"
                    placeholder="vous@exemple.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="pl-10"
                    required
                  />
                </div>
              </div>

              <div className="flex items-start space-x-2">
                <Checkbox
                  id="rgpd-consent"
                  checked={consent}
                  onCheckedChange={(checked) => setConsent(checked === true)}
                  className="mt-0.5"
                />
                <Label
                  htmlFor="rgpd-consent"
                  className="text-xs text-muted-foreground leading-relaxed font-normal cursor-pointer"
                >
                  J&apos;accepte que mon adresse email soit conservée afin d&apos;être tenu
                  informé de l&apos;ouverture de Brin de Cocagne, conformément à notre{" "}
                  <Link href="/politique-confidentialite" className="underline hover:text-foreground">
                    politique de confidentialité
                  </Link>
                  .
                </Label>
              </div>

              <Button type="submit" className="w-full" disabled={isSubmitting}>
                {isSubmitting ? (
                  <>
                    <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                    Envoi en cours...
                  </>
                ) : (
                  "Me tenir informé"
                )}
              </Button>
            </form>
          )}

          <p className="text-xs text-muted-foreground pt-4">
            Fénols (81600), entre Albi et Gaillac — Tarn
          </p>
        </div>
      </div>
    </>
  );
}