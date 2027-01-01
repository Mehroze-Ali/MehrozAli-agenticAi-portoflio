import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { SITE_URL } from "@/content/links";
import "./globals.css";

/* Albert Sans, SIL Open Font License */
const albert = localFont({
  variable: "--font-albert",
  src: [
    { path: "../fonts/albert-sans-latin-300-normal.woff2", weight: "300" },
    { path: "../fonts/albert-sans-latin-400-normal.woff2", weight: "400" },
    { path: "../fonts/albert-sans-latin-500-normal.woff2", weight: "500" },
  ],
});

const title = "Mehrose Ali, AI Engineer";
const description = "I build AI agents and machine learning systems that read, listen and take action. AI engineer and co-founder of NEURIS, in Wah Cantt, Pakistan.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title,
  description,
  alternates: { canonical: "/" },
  openGraph: { type: "website", url: "/", siteName: "Mehrose Ali", title, description },
  twitter: { card: "summary_large_image", title, description },
};
export const viewport: Viewport = { themeColor: "#070b0b", colorScheme: "dark", viewportFit: "cover" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={albert.variable}>
      <body>
        <noscript><style>{".invisible,.split-parent{visibility:visible!important}"}</style></noscript>
        {children}
      </body>
    </html>
  );
}
