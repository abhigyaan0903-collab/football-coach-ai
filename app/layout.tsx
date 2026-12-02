import type { Metadata } from "next";
import "./globals.css";
import "./legal.css";
import SiteFooter from "@/components/SiteFooter";

export const metadata: Metadata = {
  title: "Football Coach AI | Your game, understood.",
  description: "AI-powered football performance analysis and personalised coaching.",
  icons: { icon: "/football-coach-logo.svg", apple: "/football-coach-logo.svg" }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}<SiteFooter /></body></html>;
}
