
import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import styles from "./layout.module.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "Next.js Training",
  description: "My professional full-stack development journey",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <header className={styles.header}>
          <div className={styles.headerInner}>
            <Link href="/" className={styles.logo}>
              My Next.js App
            </Link>

            <nav className={styles.navigation}>
              <Link href="/">Home</Link>
              <Link href="/about">About</Link>
              <Link href="/dashboard">Dashboard</Link>
            </nav>
          </div>
        </header>

        <div className={styles.content}>
          {children}
        </div>

        <footer className={styles.footer}>
          <p>© 2026 My Next.js Learning Project</p>
          <p>Built with Next.js, React and TypeScript.</p>
        </footer>
      </body>
    </html>
  );
}
