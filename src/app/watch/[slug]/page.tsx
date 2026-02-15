import Link from "next/link";
import { notFound, redirect } from "next/navigation";

import { TopNav } from "@/components/top-nav";
import { getSessionUser } from "@/lib/auth";
import { createSupabaseClient } from "@/lib/supabase";
import type { NfTitle } from "@/lib/types";
import styles from "@/app/watch/[slug]/page.module.css";

type WatchPageProps = {
  params: Promise<{ slug: string }>;
};

export default async function WatchPage({ params }: WatchPageProps) {
  const user = await getSessionUser();
  if (!user) {
    redirect("/login");
  }

  const { slug } = await params;
  const supabase = createSupabaseClient();
  const { data } = await supabase.from("nf_titles").select("*").eq("slug", slug).maybeSingle();
  const title = data as NfTitle | null;

  if (!title) {
    notFound();
  }

  return (
    <main className={styles.page}>
      <TopNav userName={user.fullName} />

      <section className={styles.content}>
        <div className={styles.playerCard}>
          <video
            className={styles.player}
            controls
            autoPlay
            poster={title.backdrop_url}
            src={title.video_url}
            data-testid="watch-player"
          />
        </div>

        <aside className={styles.info}>
          <h1 data-testid="watch-title">{title.title}</h1>
          <p>{title.synopsis}</p>
          <ul>
            <li>Genre: {title.genre}</li>
            <li>Rating: {title.maturity_rating}</li>
            <li>Duration: {title.duration_label}</li>
            <li>Release: {title.release_year}</li>
          </ul>
          <Link href="/browse" className="btn btn-ghost">
            Back to browse
          </Link>
        </aside>
      </section>
    </main>
  );
}
