import "./globals.css";
import type { Metadata } from "next";
import ThemeInitializer from "./theme-initializer";

const SITE_TITLE = "Hellos";
const SITE_DESCRIPTION = "A warm greeting delivered with playful color gradients.";

export const metadata: Metadata = {
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  openGraph: {
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    type: "website",
    url: "https://agentic-17fdd024.vercel.app",
    siteName: SITE_TITLE
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <ThemeInitializer />
        {children}
      </body>
    </html>
  );
}
