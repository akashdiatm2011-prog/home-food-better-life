"use client";

import { AuthForm } from "@/components/auth-form";

export default function SellerLoginPage() {
  return (
    <main className="auth-page">
      <section className="auth-shell">
        <div className="auth-copy">
          <p className="eyebrow">Seller login</p>
          <h1>Sign in to publish and manage food.</h1>
          <p className="lead">
            Sign in securely to manage your food listings. New seller accounts require approval before publishing.
          </p>
        </div>

        <AuthForm role="vendor" label="seller" />
      </section>
    </main>
  );
}
