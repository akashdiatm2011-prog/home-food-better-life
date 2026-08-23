"use client";

import { AuthForm } from "@/components/auth-form";

export default function BuyerLoginPage() {
  return (
    <main className="auth-page">
      <section className="auth-shell">
        <div className="auth-copy">
          <p className="eyebrow">Buyer login</p>
          <h1>Sign in to book today&apos;s food.</h1>
          <p className="lead">
            Sign in securely to browse today&apos;s listings. New accounts are assigned the buyer role when they register.
          </p>
        </div>

        <AuthForm role="buyer" label="buyer" />
      </section>
    </main>
  );
}
