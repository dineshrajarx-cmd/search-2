import type { Metadata } from "next";
import "@fontsource-variable/space-grotesk/index.css";
import "./globals.css";
export const metadata: Metadata = {
  title: "SEARCH 2.0 — SEO.Course.Tamil",
  description: "An interactive strategy fieldbook for SEO.Course.Tamil.",
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
