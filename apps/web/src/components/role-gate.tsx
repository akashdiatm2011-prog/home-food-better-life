"use client";

import { useEffect, type ReactNode } from "react";
import { usePathname, useRouter } from "next/navigation";
import { roleHome, type AppRole } from "@/lib/auth";
import { useAuth } from "@/components/auth-provider";

export function RoleGate({ allowedRoles, children }: { allowedRoles: AppRole[]; children: ReactNode }) {
  const { isLoading, profile, error } = useAuth();
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (isLoading) return;
    if (!profile) {
      router.replace(pathname.startsWith("/seller") ? "/seller/login" : "/buyer/login");
      return;
    }
    if (!allowedRoles.includes(profile.role)) {
      router.replace(roleHome[profile.role]);
    }
  }, [allowedRoles, isLoading, pathname, profile, router]);

  if (isLoading) return <main className="status-page">Checking your account…</main>;
  if (error || !profile || !allowedRoles.includes(profile.role)) return <main className="status-page">Redirecting…</main>;

  return <>{children}</>;
}
