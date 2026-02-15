import Link from "next/link";

import { LogoutButton } from "@/components/logout-button";
import styles from "@/components/top-nav.module.css";

type TopNavProps = {
  userName?: string;
};

export function TopNav({ userName }: TopNavProps) {
  return (
    <header className={styles.nav}>
      <Link href="/" className={styles.logo}>
        STREAMBOX
      </Link>

      <nav className={styles.links}>
        <Link href="/browse">Home</Link>
      </nav>

      <div className={styles.user}>
        {userName ? <span data-testid="user-greeting">Hi, {userName}</span> : null}
        <LogoutButton compact />
      </div>
    </header>
  );
}
