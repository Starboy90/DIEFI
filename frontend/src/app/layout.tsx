import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "DIEFI — Your fitness, your rhythm",
  description: "A connected fitness and nutrition workspace with personal plans and AI guidance."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
