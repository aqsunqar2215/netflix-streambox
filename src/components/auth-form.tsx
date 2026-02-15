"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";

import styles from "@/components/auth-form.module.css";

type Mode = "login" | "signup";

type AuthFormProps = {
  mode: Mode;
  nextPath?: string;
};

export function AuthForm({ mode, nextPath = "/browse" }: AuthFormProps) {
  const router = useRouter();

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setPending(true);
    setError(null);

    const endpoint = mode === "signup" ? "/api/auth/register" : "/api/auth/login";
    const payload =
      mode === "signup" ? { fullName: fullName.trim(), email: email.trim(), password } : { email, password };

    const response = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    const data = (await response.json().catch(() => ({}))) as { error?: string };
    if (!response.ok) {
      setError(data.error || "Auth request failed.");
      setPending(false);
      return;
    }

    router.push(nextPath || "/browse");
    router.refresh();
  }

  return (
    <div className={styles.card}>
      <h1>{mode === "signup" ? "Create your account" : "Sign in"}</h1>
      <p>{mode === "signup" ? "Start streaming in seconds." : "Welcome back. Continue watching."}</p>

      <form onSubmit={onSubmit} className={styles.form}>
        {mode === "signup" ? (
          <label>
            Full Name
            <input
              data-testid="full-name-input"
              autoComplete="name"
              required
              minLength={2}
              value={fullName}
              onChange={(event) => setFullName(event.target.value)}
              placeholder="John Doe"
            />
          </label>
        ) : null}

        <label>
          Email
          <input
            data-testid="email-input"
            type="email"
            autoComplete="email"
            required
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="you@example.com"
          />
        </label>

        <label>
          Password
          <input
            data-testid="password-input"
            type="password"
            autoComplete={mode === "signup" ? "new-password" : "current-password"}
            required
            minLength={8}
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            placeholder="••••••••"
          />
        </label>

        {error ? (
          <p className={styles.error} role="alert" data-testid="auth-error">
            {error}
          </p>
        ) : null}

        <button data-testid={mode === "signup" ? "signup-submit" : "login-submit"} type="submit" disabled={pending}>
          {pending ? "Please wait..." : mode === "signup" ? "Get Started" : "Sign In"}
        </button>
      </form>

      <div className={styles.switch}>
        {mode === "signup" ? (
          <>
            Already have an account? <Link href="/login">Sign in</Link>
          </>
        ) : (
          <>
            New to Streambox? <Link href="/signup">Create account</Link>
          </>
        )}
      </div>
    </div>
  );
}
