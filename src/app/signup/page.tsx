import { AuthForm } from "@/components/auth-form";
import styles from "@/app/auth-page.module.css";

type SignupPageProps = {
  searchParams: Promise<{ next?: string }>;
};

export default async function SignupPage({ searchParams }: SignupPageProps) {
  const params = await searchParams;
  const nextPath = params.next && params.next.startsWith("/") ? params.next : "/browse";

  return (
    <main className={styles.wrapper}>
      <AuthForm mode="signup" nextPath={nextPath} />
    </main>
  );
}
