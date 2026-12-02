import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, JetBrains_Mono, Manrope } from "next/font/google";
import { person } from "@/content/profile";
import "./globals.css";

const manrope = Manrope({ subsets: ["latin"], variable: "--font-manrope", display: "swap" });
const jetbrains = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jetbrains", display: "swap" });
const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const description =
  "AI Engineer at PerkFlow building agents, RAG systems and LLM inference that hold up in production. Previously OpenAI (contract), Souloxy and Boeing; first place at the Anthropic Claude Builders Hackathon 2026.";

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
  themeColor: "#07080b",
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
      className={`${manrope.variable} ${jetbrains.variable} ${cormorant.variable}`}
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
