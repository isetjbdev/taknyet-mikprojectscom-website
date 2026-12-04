import type { Metadata } from "next";
import { Fraunces, Outfit } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  variable: "--font-sans",
  subsets: ["latin"],
});

const fraunces = Fraunces({
  variable: "--font-display",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://mikprojects.com"),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className={`${outfit.variable} ${fraunces.variable} h-full`}>
      <body className="min-h-full bg-background text-foreground antialiased">
        <script
          dangerouslySetInnerHTML={{
            __html: `document.documentElement.lang=location.pathname.indexOf("/en")===0?"en":"fr"`,
          }}
        />
        {children}
      </body>
    </html>
  );
}
