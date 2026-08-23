"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { FirebaseError } from "firebase/app";
import { registerWithEmail, roleHome, signInWithEmail, type AppRole } from "@/lib/auth";

type AuthFormProps = {
  role: Extract<AppRole, "buyer" | "vendor">;
  label: string;
};

export function AuthForm({ role, label }: AuthFormProps) {
  const [isRegistering, setIsRegistering] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const router = useRouter();

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    const form = new FormData(event.currentTarget);
    const email = String(form.get("email") || "").trim();
    const password = String(form.get("password") || "");
    const displayName = String(form.get("displayName") || "").trim();

    if (isRegistering && displayName.length < 2) {
      setError("Enter a name with at least 2 characters.");
      return;
    }
    if (password.length < 8) {
      setError("Use a password with at least 8 characters.");
      return;
    }

    setIsSubmitting(true);
    try {
      const profile = isRegistering
        ? await registerWithEmail({ displayName, email, password, role })
        : await signInWithEmail(email, password);

      if (!profile) {
        setError("This account has no FoodFlow profile. Register a new account or contact support.");
        return;
      }
      if (profile.role !== role) {
        setError(`This account is registered as a ${profile.role.replace("_", " ")}.`);
        return;
      }
      router.replace(roleHome[profile.role]);
    } catch (reason) {
      setError(toMessage(reason));
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <form className="auth-card" onSubmit={handleSubmit} noValidate>
      {isRegistering && (
        <label>
          Name
          <input name="displayName" placeholder="Your name" autoComplete="name" required />
        </label>
      )}
      <label>
        Email
        <input name="email" type="email" placeholder="you@example.com" autoComplete="email" required />
      </label>
      <label>
        Password
        <input name="password" type="password" placeholder="At least 8 characters" autoComplete={isRegistering ? "new-password" : "current-password"} required minLength={8} />
      </label>
      {error && <p className="form-error" role="alert">{error}</p>}
      <button type="submit" disabled={isSubmitting}>{isSubmitting ? "Please wait…" : isRegistering ? `Create ${label} account` : `Continue as ${label}`}</button>
      <button className="text-button" type="button" onClick={() => { setIsRegistering((value) => !value); setError(null); }}>
        {isRegistering ? "Already have an account? Sign in" : "New here? Create an account"}
      </button>
      <p className="microcopy">Phone OTP is enabled after Firebase Phone Authentication and an approved reCAPTCHA domain are configured.</p>
    </form>
  );
}

function toMessage(reason: unknown) {
  if (reason instanceof FirebaseError) {
    const messages: Record<string, string> = {
      "auth/email-already-in-use": "An account already exists for this email.",
      "auth/invalid-credential": "The email or password is incorrect.",
      "auth/invalid-email": "Enter a valid email address.",
      "auth/weak-password": "Use a stronger password.",
      "auth/too-many-requests": "Too many attempts. Please try again later.",
    };
    return messages[reason.code] || "We could not complete authentication. Please try again.";
  }
  if (reason instanceof Error && reason.message.startsWith("Firebase is not configured")) {
    return reason.message;
  }
  return "We could not complete authentication. Please try again.";
}
