import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Haldoor Hospital | Modern Healthcare & Management System",
  description: "Full-stack hospital management platform with public website, appointments, and role dashboards.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
