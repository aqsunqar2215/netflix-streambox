import Link from "next/link";

export default function NotFoundPage() {
  return (
    <main
      style={{
        minHeight: "100vh",
        display: "grid",
        placeItems: "center",
        textAlign: "center",
        padding: "24px",
      }}
    >
      <section>
        <h1 style={{ fontFamily: "var(--font-display)", fontSize: "4rem", margin: 0 }}>404</h1>
        <p style={{ color: "var(--text-soft)", marginBottom: "14px" }}>This title does not exist.</p>
        <Link href="/browse" className="btn btn-primary">
          Go back
        </Link>
      </section>
    </main>
  );
}
