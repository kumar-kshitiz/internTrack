import { Outfit } from "next/font/google";
import "./globals.css";
import Link from "next/link";
import { FiHome, FiPlus } from "react-icons/fi";
import styles from "./layout.module.css";

const outfit = Outfit({ subsets: ["latin"] });

export const metadata = {
  title: "InternTrack",
  description: "Manage and search your internship applications efficiently.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={outfit.className}>
        <nav className={styles.navbar}>
          <div className={styles.navContainer}>
            <Link href="/" className={styles.logo}>
              <span className={styles.logoIcon}></span>
              InternTrack
            </Link>
            <div className={styles.navLinks}>
              <Link href="/" className={styles.navLink}>
                <FiHome /> Dashboard
              </Link>
              <Link href="/new" className={`${styles.navLink} ${styles.primaryBtn}`}>
                <FiPlus /> New Application
              </Link>
            </div>
          </div>
        </nav>
        <main className={styles.mainContent}>
          {children}
        </main>
      </body>
    </html>
  );
}
