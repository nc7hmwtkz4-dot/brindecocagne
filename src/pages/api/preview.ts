import type { NextApiRequest, NextApiResponse } from "next";

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  const { secret } = req.query;
  const expectedSecret = process.env.PREVIEW_SECRET;

  if (!expectedSecret || secret !== expectedSecret) {
    res.status(401).send("Accès refusé.");
    return;
  }

  const isProduction = process.env.NODE_ENV === "production";
  const maxAge = 60 * 60 * 24 * 90;
  const cookieValue = [
    `cocagne_preview_access=${expectedSecret}`,
    "Path=/",
    `Max-Age=${maxAge}`,
    "HttpOnly",
    "SameSite=Lax",
    isProduction ? "Secure" : "",
  ]
    .filter(Boolean)
    .join("; ");

  res.setHeader("Set-Cookie", cookieValue);
  res.redirect(302, "/");
}