import type { Metadata } from "next";
import localFont from "next/font/local";
import { MotionProvider } from "@/components/MotionProvider";
import { PROFILE } from "@/data/portfolio";
import "./globals.css";

const inter = localFont({
  src: "./fonts/inter-latin.woff2",
  variable: "--font-inter",
  weight: "300 800",
  display: "swap",
});

const jakarta = localFont({
  src: "./fonts/plus-jakarta-sans-latin.woff2",
  variable: "--font-jakarta",
  weight: "500 800",
  display: "swap",
});

const jetbrainsMono = localFont({
  src: "./fonts/jetbrains-mono-latin.woff2",
  variable: "--font-mono",
  weight: "400 700",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://my-portfolio-two-omega-36.vercel.app"),
  title: {
    default: "Md Ashraf — AI/ML Engineer | Data Scientist | Generative AI Developer",
    template: "%s | Md Ashraf",
  },
  description:
    "Portfolio of Md Ashraf, M.E. Data Science postgraduate from Army Institute of Technology (AIT), Pune, and Machine Learning Intern at ILBS & MeitY New Delhi. Specializing in Healthcare AI, LLMs, RAG, Multi-Agent Systems, and Graph Neural Networks.",
  keywords: [
    "Md Ashraf",
    "AI/ML Engineer",
    "Data Scientist",
    "Generative AI",
    "LLMs",
    "RAG",
    "LangGraph",
    "Healthcare AI",
    "AIT Pune",
    "ILBS",
    "MeitY",
    "PrecisionRX",
    "LiverCare AI",
    "Graph Neural Networks",
  ],
  authors: [{ name: "Md Ashraf", url: PROFILE.githubUrl }],
  openGraph: {
    type: "website",
    locale: "en_US",
    title: "Md Ashraf — AI/ML Engineer | Data Scientist | Generative AI Developer",
    description:
      "M.E. Data Science postgraduate (AIT Pune) and ML Intern (ILBS & MeitY) building clinical AI, pharmacogenomics, multi-agent systems, and GNN research.",
    images: [
      {
        url: "/images/md-ashraf-portrait.jpg",
        width: 1172,
        height: 1324,
        alt: "Md Ashraf — AI/ML Engineer & Data Scientist",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Md Ashraf — AI/ML Engineer | Data Scientist | Generative AI Developer",
    description:
      "M.E. Data Science (AIT Pune) · ML Intern at ILBS & MeitY · Healthcare AI, LLMs, RAG & Multi-Agent Systems.",
    images: ["/images/md-ashraf-portrait.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: PROFILE.name,
  jobTitle: PROFILE.headline,
  description: PROFILE.tagline,
  email: `mailto:${PROFILE.email}`,
  alumniOf: [
    {
      "@type": "CollegeOrUniversity",
      name: "Army Institute of Technology, Pune",
    },
    {
      "@type": "CollegeOrUniversity",
      name: "Khwaja Moinuddin Chishti Language University",
    },
  ],
  sameAs: [PROFILE.githubUrl, PROFILE.linkedinUrl],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${jakarta.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-screen bg-[#F8FAFC] text-slate-900 selection:bg-sky-200 selection:text-slate-900">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[200] focus:rounded-xl focus:bg-blue-600 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
        >
          Skip to main content
        </a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
