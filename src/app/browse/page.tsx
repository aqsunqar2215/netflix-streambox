import Image from "next/image";
import Link from "next/link";
import { redirect } from "next/navigation";

import styles from "@/app/browse/page.module.css";
import { MyListToggle } from "@/components/my-list-toggle";
import { TopNav } from "@/components/top-nav";
import { getSessionUser } from "@/lib/auth";
import { createSupabaseClient } from "@/lib/supabase";
import type { NfTitle } from "@/lib/types";

type BrowseRow = {
  label: string;
  titles: NfTitle[];
};

function buildRows(titles: NfTitle[], myListIds: Set<string>): BrowseRow[] {
  const byYear = [...titles].sort((a, b) => b.release_year - a.release_year);
  const byDuration = [...titles].sort((a, b) => b.duration_label.localeCompare(a.duration_label));
  const actionAndThriller = titles.filter((item) => item.genre === "Action" || item.genre === "Thriller");
  const dramaAndSciFi = titles.filter((item) => item.genre === "Drama" || item.genre === "Sci-Fi");
  const myList = titles.filter((item) => myListIds.has(item.id));

  const rows: BrowseRow[] = [
    { label: "Trending Now", titles },
    { label: "New & Noteworthy", titles: byYear },
    { label: "Action & Thriller", titles: actionAndThriller.length ? actionAndThriller : titles },
    { label: "Drama & Sci-Fi", titles: dramaAndSciFi.length ? dramaAndSciFi : titles },
    { label: "Long Night Picks", titles: byDuration },
  ];

  if (myList.length) {
    rows.splice(1, 0, { label: "My List", titles: myList });
  }

  return rows;
}

export default async function BrowsePage() {
  const user = await getSessionUser();
  if (!user) {
    redirect("/login");
  }

  const supabase = createSupabaseClient();
  const [{ data: titles }, { data: myList }] = await Promise.all([
    supabase.from("nf_titles").select("*").order("featured_rank", { ascending: true }),
    supabase.from("nf_my_list").select("title_id").eq("user_id", user.id),
  ]);

  const allTitles = (titles ?? []) as NfTitle[];
  const listSet = new Set((myList ?? []).map((item) => item.title_id as string));
  const featured = allTitles[0];
  const rows = buildRows(allTitles, listSet);

  return (
    <main className={styles.page}>
      <TopNav userName={user.fullName} />

      {featured ? (
        <section className={styles.hero} style={{ backgroundImage: `url(${featured.backdrop_url})` }}>
          <div className={styles.heroShade} />
          <div className={styles.heroContent}>
            <p className={styles.heroTag}>Featured</p>
            <h1>{featured.title}</h1>
            <p>{featured.synopsis}</p>
            <div className={styles.heroActions}>
              <Link href={`/watch/${featured.slug}`} className="btn btn-primary" data-testid="featured-watch-button">
                Watch now
              </Link>
              <MyListToggle titleId={featured.id} initialInList={listSet.has(featured.id)} />
            </div>
          </div>
        </section>
      ) : null}

      <section className={styles.rows}>
        {rows.map((row) => (
          <article key={row.label} className={styles.row}>
            <header className={styles.rowHeader}>
              <h2>{row.label}</h2>
              <span>{row.titles.length} titles</span>
            </header>

            <div className={styles.carousel}>
              {row.titles.map((title) => (
                <div key={`${row.label}-${title.id}`} className={styles.card} data-testid={`title-card-${title.slug}`}>
                  <Link href={`/watch/${title.slug}`} className={styles.posterWrap}>
                    <Image
                      src={title.poster_url}
                      alt={title.title}
                      className={styles.poster}
                      width={600}
                      height={900}
                      unoptimized
                    />
                  </Link>
                  <div className={styles.meta}>
                    <strong>{title.title}</strong>
                    <span>
                      {title.release_year} • {title.duration_label} • {title.maturity_rating}
                    </span>
                  </div>
                  <div className={styles.cardActions}>
                    <Link href={`/watch/${title.slug}`} className="btn btn-primary">
                      Play
                    </Link>
                    <MyListToggle titleId={title.id} initialInList={listSet.has(title.id)} />
                  </div>
                </div>
              ))}
            </div>
          </article>
        ))}
      </section>
    </main>
  );
}
