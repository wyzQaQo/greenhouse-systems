import type { SiteCopy } from "@/lib/site-copy";

type ProductCopy = SiteCopy["productsPage"]["products"][number];

/** A catalog card: the per-locale translated copy plus a presentation image. */
export interface GreenhouseProduct extends ProductCopy {
  img: string;
}

/** English catalog, kept as the reference source and as the `/en` content. */
export const products: GreenhouseProduct[] = [
  {
    name: "24V DC Blackout Screen Motor",
    tag: "IP65 | 60NM | Silent",
    desc: "Internal tubular motor for blackout/energy screen systems. 100% light deprivation capability. Anti-condensation heating element.",
    feat: [
      { l: "Torque", v: "60NM" },
      { l: "Voltage", v: "24V DC" },
      { l: "Speed", v: "3.5 RPM" },
      { l: "IP Rating", v: "IP65" },
    ],
    img: "https://picsum.photos/seed/motor-bk/800/600",
  },
  {
    name: "3-Phase Gear Motor 200NM",
    tag: "380V | 200NM | Industrial",
    desc: "Heavy-duty rack & pinion drive motor for large commercial greenhouse ventilation and shading systems.",
    feat: [
      { l: "Torque", v: "200NM" },
      { l: "Power", v: "0.75kW" },
      { l: "Ratio", v: "1:800" },
      { l: "Duty", v: "S1 Continuous" },
    ],
    img: "https://picsum.photos/seed/motor-3ph/800/600",
  },
  {
    name: "Roll-Up Sidewall Motor",
    tag: "120NM | Limit Switch | Quiet",
    desc: "Tubular motor with integrated mechanical limit switches for greenhouse sidewall roll-up systems.",
    feat: [
      { l: "Torque", v: "120NM" },
      { l: "Speed", v: "12 RPM" },
      { l: "Noise", v: "<45dB" },
      { l: "Tube", v: "60mm" },
    ],
    img: "https://picsum.photos/seed/motor-roll/800/600",
  },
  {
    name: "Blackout Screen Fabric",
    tag: "100% BLACKOUT | UV | FR",
    desc: "Aluminum-laminated polyester fabric. Fire retardant M2/B1 certified. Anti-mold and UV stabilized.",
    feat: [
      { l: "Material", v: "PET+AL" },
      { l: "Blackout", v: "100%" },
      { l: "FR Rating", v: "M2/B1" },
      { l: "Warranty", v: "10 Years" },
    ],
    img: "https://picsum.photos/seed/fabric-bk/800/600",
  },
  {
    name: "Multi-Zone Climate Controller",
    tag: "IoT | MODBUS | Cloud",
    desc: "Integrated greenhouse climate controller with temperature, humidity, CO2, and PAR light sensing. PID position control.",
    feat: [
      { l: "Zones", v: "Up to 16" },
      { l: "Protocol", v: "RS485 MODBUS" },
      { l: "Sensors", v: "Temp+RH+CO2" },
      { l: "Cloud", v: "Web + App" },
    ],
    img: "https://picsum.photos/seed/controller-iot/800/600",
  },
  {
    name: "Rack & Pinion Assembly",
    tag: "Galvanized | 2M Lengths",
    desc: "Hot-dip galvanized steel rack and matching pinion gear for vent and shading drive systems.",
    feat: [
      { l: "Material", v: "Galvanized Steel" },
      { l: "Module", v: "M4" },
      { l: "Length", v: "2000mm" },
      { l: "Pinion", v: "20 teeth" },
    ],
    img: "https://picsum.photos/seed/rack-pinion/800/600",
  },
];

/** Product imagery, in the same order as the catalog. */
export const productImages: string[] = [
  "https://picsum.photos/seed/motor-bk/800/600",
  "https://picsum.photos/seed/motor-3ph/800/600",
  "https://picsum.photos/seed/motor-roll/800/600",
  "https://picsum.photos/seed/fabric-bk/800/600",
  "https://picsum.photos/seed/controller-iot/800/600",
  "https://picsum.photos/seed/rack-pinion/800/600",
];
