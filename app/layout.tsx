import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "TPI Class of 2026 | Convocation Poster Maker",
  description: "Create your free 41st Convocation poster for The Polytechnic, Ibadan."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
