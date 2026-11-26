import type { Metadata } from "next";
import localFont from "next/font/local";
import { edition } from "./edition";
import "./globals.css";

const blackletter = localFont({
  src: "./fonts/blackletter.woff2",
  variable: "--blackletter",
  display: "swap",
});
const display = localFont({
  src: [
    { path: "./fonts/playfair.woff2", weight: "400 900", style: "normal" },
    {
      path: "./fonts/playfair-italic.woff2",
      weight: "400 900",
      style: "italic",
    },
  ],
  variable: "--display",
  display: "swap",
});
const body = localFont({
  src: "./fonts/source-serif.woff2",
  variable: "--body",
  weight: "400 700",
  display: "swap",
});

const description =
  "An independent digital newspaper featuring Aswin Panengal’s work in AI, full-stack development, and creative software.";
const socialImage = "/images/edition-social.jpg";
const socialImageAlt = `${edition.name} on the front page of his Independent Portfolio Edition`;
const socialUrl = process.env.SITE_URL
  ? new URL(socialImage, process.env.SITE_URL).href
  : socialImage;

export const metadata: Metadata = {
  metadataBase: process.env.SITE_URL
    ? new URL(process.env.SITE_URL)
    : undefined,
  title: `${edition.name} | Independent Portfolio Edition`,
  description,
  openGraph: { title: edition.paper, description, type: "website" },
  twitter: { card: "summary_large_image", title: edition.paper, description },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${blackletter.variable} ${display.variable} ${body.variable}`}
      suppressHydrationWarning
    >
      <head>
        <meta property="og:image" content={socialUrl} />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="og:image:alt" content={socialImageAlt} />
        <meta name="twitter:image" content={socialUrl} />
        <meta name="twitter:image:alt" content={socialImageAlt} />
      </head>
      <body>{children}</body>
    </html>
  );
}
