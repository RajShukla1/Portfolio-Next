import { Inter } from "next/font/google";
import "./globals.css";
import ClientLayout from "./ClientLayout";

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "Raj Pawan Shukla | Software Developer",
  description: "Experienced Software Developer with over 15 years in tech, specializing in Magento 2, React, and robust web architectures.",
  keywords: "Software Developer, Magento 2, React, Next.js, SEO, Portfolio, Raj Pawan Shukla",
  authors: [{ name: "Raj Pawan Shukla" }],
  creator: "Raj Pawan Shukla",
  openGraph: {
    title: "Raj Pawan Shukla | Software Developer",
    description: "Experienced Software Developer with over 15 years in tech, specializing in Magento 2, React, and robust web architectures.",
    url: "https://rajshukla-portfolio.vercel.app",
    siteName: "Raj Pawan Shukla Portfolio",
    locale: "en_US",
    type: "profile",
  },
  twitter: {
    card: "summary_large_image",
    title: "Raj Pawan Shukla | Software Developer",
    description: "Experienced Software Developer with over 15 years in tech, specializing in Magento 2, React, and robust web architectures.",
  },
  alternates: {
    canonical: "https://rajshukla-portfolio.vercel.app",
  },
};

export default function RootLayout({ children }) {
  // Global JSON-LD Schema for SEO
  const personSchema = {
    "@context": "https://schema.org",
    "@type": "Person",
    "name": "Raj Pawan Shukla",
    "jobTitle": "Senior Software Developer",
    "url": "https://rajshukla-portfolio.vercel.app",
    "sameAs": [
      "https://github.com/rajshukla140",
      "https://medium.com/@rajshukla140"
    ],
    "description": "Experienced Software Developer with over 15 years in tech, specializing in Magento 2, React, and robust web architectures.",
    "knowsAbout": ["SEO", "Web Development", "Marketing", "Magento 2", "React", "Next.js", "Docker"]
  };

  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        />
      </head>
      <body className={inter.className}>
        <ClientLayout>
          {children}
        </ClientLayout>
      </body>
    </html>
  );
}
