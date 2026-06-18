import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Next Gen Learning Dashboard",
  description: "Frontend Intern Challenge",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
    return (
      <html lang="en" data-scroll-behavior="smooth" suppressHydrationWarning>
      <body className={inter.className}>{children}</body>
    </html>
  );
}
