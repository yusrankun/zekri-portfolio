import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Zekri Fitra Ramadhan | Data & AI",
  description: "Portfolio of Zekri Fitra Ramadhan — Data, AI, Machine Learning, and Automation.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
