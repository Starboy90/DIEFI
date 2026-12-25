import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = { title: "DIEFI — Fitness, made personal", description: "Your personal fitness and nutrition workspace." };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
