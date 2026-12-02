import type { Metadata } from "next";
import {
  buildOrganizationSchema,
  buildWebSiteSchema,
  buildFAQSchema,
  renderJSONLD,
} from "@/lib/seo-schema";
import { seo } from "@/data/seo";
import GoogleAnalytics from "./components/GoogleAnalytics";
import "./globals.css";

export const metadata: Metadata = {
  verification: { google: "b_3HY1OMsR0kQ9nVbwgszrQk7XxDSb7yGUS2MXGvWfE" },
  metadataBase: new URL("https://100shade.com"),
  title: { default: seo.title, template: "%s | VERDANT AUTOMATION" },
  description: seo.description,
  keywords: [...seo.keywords],
  openGraph: {
    title: seo.openGraph.title,
    description: seo.openGraph.description,
    type: "website",
    siteName: seo.openGraph.siteName,
    locale: "en_US",
  },
  robots: { index: true, follow: true },
};

// Site-wide structured data (preserved from the single-locale build).
const orgSchema = buildOrganizationSchema({
  name: "VERDANT AUTOMATION",
  url: "https://100shade.com",
  description:
    "Manufacturer of commercial greenhouse shading systems, blackout screen motors, gear motors, and climate automation solutions. Based in Changzhou — the global greenhouse components manufacturing hub.",
  telephone: "+86-519-8888-0000",
  email: "inquiry@verdant-automation.com",
  address: {
    streetAddress: "No. 168, Taihu East Road",
    addressLocality: "Changzhou",
    addressRegion: "Jiangsu",
    postalCode: "213000",
    addressCountry: "CN",
  },
});

const websiteSchema = buildWebSiteSchema(
  "https://100shade.com",
  "VERDANT AUTOMATION",
  "https://100shade.com/search?q={search_term_string}"
);

const generalFAQSchema = buildFAQSchema([
  {
    question: "What type of motor do I need for a commercial greenhouse blackout screen?",
    answer: "For commercial greenhouse blackout (light deprivation) systems, we recommend our 24V DC internal tubular motors with 60NM torque. These motors feature IP65 waterproof rating, anti-condensation heating elements, and MODBUS RS485 communication for integration with climate controllers. For larger installations (over 50 meters), our 3-phase 200NM rack & pinion gear motors provide the necessary power with continuous S1 duty rating.",
  },
  {
    question: "How do I calculate the torque requirement for my greenhouse shading motor?",
    answer: "Torque requirement depends on screen width, weight per square meter, and the drive mechanism. As a general guideline: blackout screens (200-300g/m2) in a 50m greenhouse typically require 50-80NM for roll-up systems and 150-200NM for rack & pinion drives. Our engineering team performs detailed calculations based on your specific greenhouse dimensions — contact us with your project specifications for a free consultation.",
  },
  {
    question: "Are your greenhouse motors certified for North American and European markets?",
    answer: "Yes. All VERDANT motors carry CE certification for the European market and UL listing for North America. Our products comply with RoHS directives and are tested by TUV Rheinland. We provide full documentation packages including Declaration of Conformity, test reports, and material certifications with every shipment.",
  },
  {
    question: "What is the typical lead time for greenhouse shading systems?",
    answer: "Standard motors and screen systems ship within 15-25 days. Custom torque/speed configurations require 48-hour engineering review. Large project orders for commercial greenhouse facilities ship FCL from Shanghai/Ningbo with average 25-day door-to-door to US West Coast. We offer DDP terms for full container loads.",
  },
  {
    question: "Can VERDANT motors integrate with my existing greenhouse climate controller?",
    answer: "Yes. Our motors support MODBUS RS485 protocol, 0-10V analog control, and dry contact relay inputs — compatible with major climate controllers including Priva, Hoogendoorn, Ridder, and Argus. For custom integrations, our engineering team can provide protocol documentation and wiring diagrams.",
  },
]);

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning className="dark">
      <head>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: renderJSONLD(orgSchema) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: renderJSONLD(websiteSchema) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: renderJSONLD(generalFAQSchema) }} />
      </head>
      <body className="bg-[#0A1A0F] text-[#E8F5E9] antialiased">
        <GoogleAnalytics />
        {children}
      </body>
    </html>
  );
}
