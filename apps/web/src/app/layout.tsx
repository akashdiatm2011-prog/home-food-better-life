import "./globals.css";
import type { ReactNode } from "react";

export const metadata = {
  title: "Home Food Better Life",
  description: "Fresh local food with clear pricing.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
