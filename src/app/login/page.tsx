import { AuthForm } from "@/components/auth-form";
import styles from "@/app/auth-page.module.css";

type LoginPageProps = {
  searchParams: Promise<{ next?: string }>;
};

export default async function LoginPage({ searchParams }: LoginPageProps) {
  const params = await searchParams;
  const nextPath = params.next && params.next.startsWith("/") ? params.next : "/browse";

  return (
    <main className={styles.wrapper}>
      <AuthForm mode="login" nextPath={nextPath} />
    </main>
  );
}
