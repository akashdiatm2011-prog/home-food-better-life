"use client";

import { useRouter } from "next/navigation";
import { signOutUser } from "@/lib/auth";

export function SignOutButton() {
  const router = useRouter();

  async function handleSignOut() {
    await signOutUser();
    router.replace("/");
  }

  return <button className="ghost" type="button" onClick={handleSignOut}>Sign out</button>;
}
