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

/* Weak phones and data saving get still pictures and no endless motion. Only what the browser reports counts:
   Safari says nothing about memory, so an iPhone is never treated as weak. */
const WEAK = `try{var n=navigator,m=n.deviceMemory;if(innerWidth<1024&&((n.connection&&n.connection.saveData)||(m&&(m<=4||n.hardwareConcurrency<=4))))document.documentElement.dataset.weak=""}catch(e){}`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={albert.variable} suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: WEAK }} /></head>
      <body>
        <noscript><style>{".up,.words>span{opacity:1!important}"}</style></noscript>
        {children}
      </body>
    </html>
  );
}
