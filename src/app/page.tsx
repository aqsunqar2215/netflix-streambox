import Link from "next/link";

import styles from "@/app/page.module.css";

export default function LandingPage() {
  return (
    <main className={styles.page}>
      <div className={styles.overlay} />

      <header className={styles.header}>
        <span className={styles.logo}>STREAMBOX</span>
        <div className={styles.actions}>
          <Link href="/login" className="btn btn-ghost">
            Sign In
          </Link>
          <Link href="/signup" className="btn btn-primary">
            Get Started
          </Link>
        </div>
      </header>

      <section className={styles.hero}>
        <p className={styles.kicker}>Unlimited films, series, and stories.</p>
        <h1>Built to feel like movie night, every night.</h1>
        <p className={styles.subtitle}>
          Streambox is a full-stack Netflix-style experience with Supabase backend, secure auth flow, and curated
          watch catalog.
        </p>
        <div className={styles.cta}>
          <Link href="/signup" className="btn btn-primary">
            Create account
          </Link>
          <Link href="/browse" className="btn btn-ghost">
            Browse catalog
          </Link>
        </div>
      </section>

      <section className={styles.grid}>
        <article>
          <h2>Immersive UI</h2>
          <p>Layered backdrops, cinematic typography, and clear hierarchy for watch-first discovery.</p>
        </article>
        <article>
          <h2>Supabase backend</h2>
          <p>All data lives in Supabase Postgres with dedicated `nf_*` schema objects and secure RPC auth flow.</p>
        </article>
        <article>
          <h2>Tested end-to-end</h2>
          <p>Critical user journey is covered with Playwright: signup, login, browse, watch, and logout.</p>
        </article>
      </section>
    </main>
  );
}
