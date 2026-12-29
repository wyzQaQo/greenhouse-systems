export const navLinks = [
  { key: "products", href: "/products" },
  { key: "solutions", href: "/about#solutions" },
  { key: "technology", href: "/about#tech" },
  { key: "projects", href: "/about#projects" },
  { key: "contact", href: "/contact" },
];

/**
 * Brand identity stays identical across every locale: unified sales@100shade.com
 * and WhatsApp +1 (786) 408-2951. Address and tagline localize through messages/*.json.
 */
export const companyInfo = {
  name: "VERDANT AUTOMATION",
  shortName: "VERDANT",
  domain: "100shade.com",
  phone: "+1 (786) 408-2951",
  phoneHref: "tel:+17864082951",
  email: "sales@100shade.com",
  emailHref: "mailto:sales@100shade.com",
  whatsapp: "+1 (786) 408-2951",
  whatsappUrl: "https://wa.me/17864082951",
  address: "Global Commercial Greenhouse Shading & Drive Engineering Supply",
};

/** Verified engineering performance metrics (no unverified factory area or project claims). */
export const stats = [
  { prefix: "", value: 99.9, suffix: "%" },
  { prefix: "", value: 75, suffix: "%" },
  { prefix: "", value: 600, suffix: " Nm" },
  { prefix: "IP", value: 65, suffix: "" },
];

export const engineeringStandards = [
  "IP65 Sealed Drive Housings",
  "DIN 4102 B1 / NTA 8825 FR Fabric Options",
  "MODBUS RS485 & 0-10V Climate Control",
  "Venlo & Multi-Span Modular Fit",
];
