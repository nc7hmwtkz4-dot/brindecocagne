import { supabase } from "@/integrations/supabase/client";

export async function subscribeToWaitlist(email: string): Promise<void> {
  const normalizedEmail = email.trim().toLowerCase();

  const { error } = await supabase
    .from("waitlist_subscribers")
    .insert({ email: normalizedEmail, consent_rgpd: true });

  if (error) {
    if (error.code === "23505") {
      throw new Error("Cette adresse email est déjà inscrite à notre liste d'attente.");
    }
    throw new Error("Une erreur est survenue. Veuillez réessayer dans quelques instants.");
  }
}