import type {Metadata} from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Shipping Strategy Preview",
  description: "Risk-aware Shopify shipping setup prototype"
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
