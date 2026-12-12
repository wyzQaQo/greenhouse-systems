export const navLinks = [
  { key: "products", href: "/products" },
  { key: "solutions", href: "/about#solutions" },
  { key: "technology", href: "/about#tech" },
  { key: "projects", href: "/about#projects" },
  { key: "contact", href: "/contact" },
];

/**
 * Brand identity stays identical in every locale: the name is not transliterated
 * and phone/email/whatsapp never change. `address` and `tagline` are presented
 * per locale through `copy.brand` (messages/*.json).
 */
export const companyInfo = {
  name: "VERDANT AUTOMATION",
  shortName: "VERDANT",
  phone: "+86-519-8888-0000",
  email: "sales@100shade.com",
  whatsapp: "+86-139-0000-0000",
  address:
    "No. 168, Taihu East Road, Changzhou, Jiangsu, China — Global Greenhouse Components Hub",
};

/** Numeric KPIs; the human-readable labels live per locale in `copy.stats`. */
export const stats = [
  { value: 12, suffix: "+" },
  { value: 30000, suffix: "㎡" },
  { value: 500, suffix: "+" },
  { value: 99.2, suffix: "%" },
];

export const certifications = [
  "CE Certified",
  "UL Listed Motors",
  "IP65 Waterproof",
  "ISO 9001:2015",
  "RoHS Compliant",
  "TUV Rheinland",
];
