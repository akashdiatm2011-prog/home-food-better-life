import "./globals.css";
import type { ReactNode } from "react";
import { AuthProvider } from "@/components/auth-provider";

export const metadata = {
  title: "Home Food Better Life",
  description: "Fresh local food with clear pricing.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body><AuthProvider>{children}</AuthProvider></body>
    </html>
  );
}
