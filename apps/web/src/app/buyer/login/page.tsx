"use client";

import { useRouter } from "next/navigation";
import type { FormEvent } from "react";

export default function BuyerLoginPage() {
  const router = useRouter();

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    router.push("/buyer");
  }

  return (
    <main className="auth-page">
      <section className="auth-shell">
        <div className="auth-copy">
          <p className="eyebrow">Buyer login</p>
          <h1>Sign in to book today&apos;s food.</h1>
          <p className="lead">
            After login, the buyer goes straight to the buyer page with listings, checkout summary, and order controls.
          </p>
        </div>

        <form className="auth-card" onSubmit={handleSubmit}>
          <label>
            User name
            <input name="username" placeholder="Enter user name" autoComplete="username" required />
          </label>
          <label>
            Password
            <input name="password" type="password" placeholder="Enter password" autoComplete="current-password" required />
          </label>
          <button type="submit">Continue as buyer</button>
        </form>
      </section>
    </main>
  );
}
