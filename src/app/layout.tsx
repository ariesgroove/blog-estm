import type { Metadata } from "next";
import type { ReactNode } from "react";
import { redirect } from "next/navigation";
import { AccountNavigation } from "@/components/organisms/account-navigation/account-navigation";
import { currentMember } from "@/features/accounts/auth-session";
import styles from "./layout.module.css";
import "./globals.css";

// Session-aware navigation must wait for the request cookie before rendering.
export const instant = false;

export const metadata: Metadata = {
  title: "Blog officiel de l'ESTM",
  description: "Actualités, projets et discussions de la communauté ESTM.",
};

type RootLayoutProps = { children: ReactNode };

export default async function RootLayout({ children }: RootLayoutProps) {
  const member = await currentMember();
  if (member.status === "expired") redirect("/api/auth/clear-session");

  return (
    <html lang="fr">
      <body>
        <AccountNavigation member={member} />
        {children}
        <footer className={styles.footer}>
          <p>ESTM Dakar</p>
        </footer>
      </body>
    </html>
  );
}
