// Slides of demo 2. Names, prices and photos of the products are the ones in the catalogue; the first slide is about the company.
type Picture = { src: string; alt: string };

// the slide about the company: a headline (its last words in blue), a short text and the brands
export type CompanySlide = { kind: "company"; title: string; accent: string; subtitle: string; text: string; logos: Picture[]; href: string };
// a group of products, shown together in one picture (made by tools/make-slide-groups.mjs)
export type SlideProduct = { id: string; short: string; name: string; price: string; href: string; image: string };
export type ProductSlide = {
  kind: "product";
  title: string;
  subtitle: string;
  logos: Picture[]; // brand logos above the title
  image: Picture;
  href: string; // all products of this group
  products: SlideProduct[];
};
export type Slide = CompanySlide | ProductSlide;

const brand = (file: string) => `/image/cache/catalog/${file}`;

export const SLIDES: Slide[] = [
  {
    kind: "company",
    title: "Building Networks That Keep",
    accent: "Business Running",
    subtitle: "IT & Network Solutions Company",
    text: "We design, supply and support networks for internet providers, offices and data centers, with genuine equipment from trusted brands.",
    logos: [
      { src: brand("Brand-ALL/Cisco-150x70-300x140.png.webp"), alt: "Cisco" },
      { src: brand("Brand-ALL/Mikrotik-150x70-300x140.png.webp"), alt: "MikroTik" },
      { src: brand("website/brand/huawei-300x140.png.webp"), alt: "Huawei" },
    ],
    href: "#solutions",
  },
  {
    kind: "product",
    title: "Cisco Switches",
    subtitle: "Access to Data Center",
    logos: [
      { src: brand("Brand-ALL/Cisco-150x70-150x70.png.webp"), alt: "Cisco" },
    ],
    image: { src: "/image/slider-dcore/group-switches.webp", alt: "Three Cisco network switches" },
    href: "/network-switch",
    products: [
      { id: "478", short: "Nexus 9300 100G", name: "Cisco Nexus 9300 N9K-C93180YC-EX 48x 10/25GbE SFP28 + 6x 100GbE QSFP28 Network Switch", price: "155,000৳", href: "/network-switch/cisco-nexus-9300-n9k-c93180yc-ex-48x-1025gbe-sfp28-6x-100gbe-qsfp28-network-switch", image: "/image/cache/catalog/Cisco/N9K-C93180YC-EX/Cisco-N9K-C93180YC-EX-100G-Switch_P1-250x250.jpg.webp" },
      { id: "772", short: "C1300 24-Port PoE+", name: "Cisco C1300-24P-4G 24-Port Gigabit PoE+ Managed Switch with 4 Gigabit SFP Uplink Ports", price: "76,000৳", href: "/network-switch/cisco-c1300-24p-4g-24-port-gigabit-poe-managed-switch-with-4-gigabit-sfp-uplink-ports", image: "/image/cache/catalog/Cisco%20C1300-24P-4G/Cisco%20C1300-24P-4G%2024-Port%20Gigabit%20PoE+%20Managed%20Switch%20with%204%20Gigabit%20SFP%20Uplink%20Ports%20P1-250x250.jpg.webp" },
      { id: "459", short: "CBS350 24-Port", name: "Cisco CBS350-24T-4X-EU Gigabit Managed Switch with 4 x 10G SFP+ uplink ports", price: "67,000৳", href: "/network-switch/cisco-cbs350-24t-4x-eu-gigabit-managed-switch", image: "/image/cache/catalog/Cisco/CBS350-24T-4X-EU/CBS350-24T-4X-EU-250x250.jpg.webp" },
    ],
  },
  {
    kind: "product",
    title: "Fiber Tools",
    subtitle: "Splice · Test · Measure",
    logos: [
      { src: brand("Brand-ALL/Comway-150x70-150x70.png.webp"), alt: "Comway" },
      { src: brand("Brand-ALL/JILONG-150x70.png.webp"), alt: "JILONG" },
    ],
    image: { src: "/image/slider-dcore/group-fiber.webp", alt: "OTDR, fusion splicing machine and optical power meter" },
    href: "/fiber-optic-accessories",
    products: [
      { id: "432", short: "Jilong KL-6300 OTDR", name: "Jilong KL-6300 Fiber Monster OTDR", price: "115,000৳", href: "/fiber-optic-accessories/jilong-kl-6300-fiber-monster-otdr", image: "/image/cache/catalog/Category%20List/KL-6300-250x250.jpg.webp" },
      { id: "109", short: "Comway A3+ Splicer", name: "COMWAY A3+ Fusion Splicer Machine", price: "109,000৳", href: "/fiber-optic-accessories/comway-a3-fusion-splicer-machine", image: "/image/cache/catalog/Comway/1659753565-(1)-Photoroom-250x250.jpg.webp" },
      { id: "166", short: "TriBrer Power Meter", name: "TriBrer APM50NT-V15 Multi-function +10dBm OPM Mini Optical Power Meter", price: "4,000৳", href: "/fiber-optic-accessories/ tribrer-apm50nt-v15-multi-function-10dbm-opm-mini-optical-power-meter", image: "/image/cache/catalog/TriBrer/TriBrer-APM50NC-V15-P0-250x250.jpg.webp" },
    ],
  },
  {
    kind: "product",
    title: "Power Backup",
    subtitle: "Portable Power Stations",
    logos: [
      { src: brand("website/brand/marsriva-150x70.png.webp"), alt: "MARSRIVA" },
    ],
    image: { src: "/image/slider-dcore/group-power.webp", alt: "Three Marsriva portable power stations" },
    href: "/ups-and-ips",
    products: [
      { id: "550", short: "MP10 1000W", name: "Marsriva MP10 1000W Portable Power Station LiFePO4", price: "58,000৳", href: "/ups-and-ips/marsriva-mp10-1000w-portable-power-station-lifepo4", image: "/image/cache/catalog/MP10/Marsriva%20MP10%201000W%20Portable%20Power%20Station%20LiFePO4%20P1-250x250.jpg.webp" },
      { id: "761", short: "MP6 Plus 600W", name: "Marsriva MP6 Plus 600W Portable Power Station", price: "40,000৳", href: "/ups-and-ips/marsriva-mp6-plus-600w-portable-power-station", image: "/image/cache/catalog/MP6%20Plus/Marsriva%20MP6%20Plus%20600W%20Portable%20Power%20Station%20P1-250x250.jpg.webp" },
      { id: "548", short: "MP3S 300W", name: "Marsriva MP3S Portable Power Station 300W", price: "19,000৳", href: "/ups-and-ips/marsriva-mp3s-portable-power-station-300w", image: "/image/cache/catalog/MARSRIVA/Marsriva-MP3S-Portable-Power-Station-300W-%E2%80%93-Reliable-Backup---Solar-Charging-P1-250x250.jpg.webp" },
    ],
  },
];
