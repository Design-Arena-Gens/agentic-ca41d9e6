import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Smashed Burgers & Co - Business Model Canvas",
  description: "Business Model Canvas for Smashed Burgers & Co - Kerala's Premier Smashed Burger Joint",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
