import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Blog officiel de l'ESTM",
  description: "Template pédagogique du blog officiel de l'ESTM.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}
