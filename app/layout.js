import "./globals.css";

export const metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://noir-haus.vercel.app"),
  title: "Noir Haus Luxury Airbnb Gurugram",
  description:
    "Book Noir Haus for a private luxury stay in Gurugram with boutique interiors, premium amenities, and direct booking convenience.",
  keywords: [
    "Noir Haus",
    "Luxury Airbnb Gurugram",
    "Boutique stay Gurugram",
    "Direct booking luxury stay",
    "Luxury apartment Gurugram"
  ],
  openGraph: {
    title: "Noir Haus Luxury Airbnb Gurugram",
    description:
      "A cinematic boutique stay designed for couples, workcations, and elevated city escapes in Gurugram.",
    images: ["/images/hero/hero-1.jpeg"]
  }
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="bg-noir text-ivory antialiased">{children}</body>
    </html>
  );
}
