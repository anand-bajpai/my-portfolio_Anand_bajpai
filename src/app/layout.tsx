import type { Metadata } from "next";
import localFont from "next/font/local";
import Navbar from "@/components/Navbar";
import Contact from "@/components/Contact";
import Assistant from "@/components/Assistant";
import Effects from "@/hooks/useScrollReveal";
import { profile } from "@/data/portfolioData";
import "@/styles/global.css";

const manrope = localFont({ src: "../../node_modules/@fontsource-variable/manrope/files/manrope-latin-wght-normal.woff2", weight: "200 800", variable: "--sans", display: "swap" });
const display = localFont({ src: "../../node_modules/@fontsource-variable/space-grotesk/files/space-grotesk-latin-wght-normal.woff2", weight: "300 700", variable: "--display", display: "swap" });

export const metadata: Metadata = {
  title: { default: "Anand Bajpai · Software Developer | Full Stack & AI Applications", template: "%s · Anand Bajpai" },
  description: profile.summary, icons: { icon: "/favicon.svg" },
  authors: [{ name: profile.name }], openGraph: { type: "website", siteName: "Anand Bajpai", description: profile.summary }
};
const init = `try{if(localStorage.getItem('ab-mode')==='recruiter') document.documentElement.dataset.mode='recruiter'}catch{}`;
export default function Layout({ children }: { children: React.ReactNode }) {
  return <html lang="en" className={manrope.variable + " " + display.variable} suppressHydrationWarning>
    <head><script dangerouslySetInnerHTML={{ __html: init }} /></head>
    <body id="top">
      <a href="#main" className="skip">Skip to content</a>
      <Navbar />
      {children}
      <Contact />
      <Assistant />
      <Effects />
      <script type="application/ld+json" dangerouslySetInnerHTML={{
        __html: JSON.stringify({
          "@context": "https://schema.org", "@type": "Person", name: profile.name, jobTitle: profile.role,
          sameAs: [profile.github, profile.linkedin], email: profile.email
        })
      }} />
    </body>
  </html>;
}
