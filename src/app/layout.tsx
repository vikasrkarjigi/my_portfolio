import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Instrument_Serif } from "next/font/google";
import { person } from "@/content/profile";
import "./globals.css";

const geist = Geist({ subsets: ["latin"], variable: "--font-geist", display: "swap" });
const geistMono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono", display: "swap" });
const instrument = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument",
  display: "swap",
});

const description =
  "AI Engineer building agents, RAG systems and LLM inference that hold up in production. Previously Boeing, Souloxy and PerkFlow; first place at the Anthropic Claude Builders Hackathon 2026.";

export const metadata: Metadata = {
  metadataBase: new URL(person.site),
  title: { default: `${person.name} · AI Engineer`, template: `%s · ${person.name}` },
  description,
  keywords: [
    "Vikas Karjigi",
    "AI Engineer",
    "Data Scientist",
    "Forward Deployed Engineer",
    "Solutions Engineer",
    "Software Engineer",
    "RAG",
    "LLM",
    "MCP",
    "LangGraph",
  ],
  authors: [{ name: person.name, url: person.site }],
  openGraph: {
    type: "website",
    url: person.site,
    title: `${person.name} · AI Engineer`,
    description,
    siteName: person.name,
  },
  twitter: { card: "summary_large_image", title: `${person.name} · AI Engineer`, description },
  appleWebApp: { title: "Vikas", statusBarStyle: "black-translucent" },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: "#08080a",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: person.name,
  jobTitle: "AI Engineer",
  url: person.site,
  email: `mailto:${person.email}`,
  sameAs: [person.linkedin, person.github],
  alumniOf: ["Illinois Institute of Technology", "RV College of Engineering"],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      data-theme="dark"
      suppressHydrationWarning
      className={`${geist.variable} ${geistMono.variable} ${instrument.variable}`}
    >
      <head>
        {/* Apply the saved theme before first paint so there is no flash. Dark is the default. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `try{var t=localStorage.getItem("theme");document.documentElement.dataset.theme=t==="light"?"light":"dark"}catch(e){}`,
          }}
        />
      </head>
      <body className="grain font-sans antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
