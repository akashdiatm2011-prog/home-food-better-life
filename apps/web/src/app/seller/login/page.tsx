"use client";

import { useRouter } from "next/navigation";
import type { FormEvent } from "react";

export default function SellerLoginPage() {
  const router = useRouter();

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    router.push("/seller");
  }

  return (
    <main className="auth-page">
      <section className="auth-shell">
        <div className="auth-copy">
          <p className="eyebrow">Seller login</p>
          <h1>Sign in to publish and manage food.</h1>
          <p className="lead">
            After login, the seller goes to the seller page to upload today&apos;s food, set charges, and manage orders.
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
          <button type="submit">Continue as seller</button>
        </form>
      </section>
    </main>
  );
}
