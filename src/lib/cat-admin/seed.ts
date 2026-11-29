import { home } from "@/data/home";
import { getCategory } from "@/lib/categories";
import { COMMON_FAQ, newCategory, type Category, type Product, type Seed } from "./types";

// Starting content of the demo: three categories of the catalogue. The texts are SAMPLE TEXTS to be confirmed by the client.
// The specification values are guessed from the product names and features; they can be corrected in the admin.

const first = (text: string, re: RegExp) => re.exec(text)?.[1] ?? "";

const SPECS: Record<string, (name: string, all: string) => Record<string, string>> = {
  "network-switch": (name, all) => {
    // "24-Port", "24 Port" and "48x" all count
    const ports = first(name, /\b(\d{1,2})\s*(?:x(?!\d)|[-× ]?\s*port)/i);
    return {
      ports: ports ? `${ports} Port` : "",
      poe: /poe/i.test(all) ? "Yes" : "No",
      management: /unmanaged/i.test(name) ? "Unmanaged" : /\bmanaged/i.test(name) ? "Managed" : "",
      speed: /100G/i.test(all) ? "100G" : /10G(b|E|\b)|SFP\+/i.test(all) ? "10G" : /2\.5G/i.test(all) ? "2.5G" : /gigabit|1000M/i.test(all) ? "1G" : "",
    };
  },
  olt: (name, all) => {
    const ports = /single pon/i.test(name) ? "1" : first(name, /\b(\d{1,2})\s*[- ]?port/i);
    return {
      pon: /xgs|10g[- ]?pon/i.test(name) ? "XGS-PON" : /gpon/i.test(name) ? "GPON" : /epon/i.test(name) ? "EPON" : "",
      ponports: ports ? `${ports} Port` : "",
      uplink: /10G(b|E|\b)|SFP\+/i.test(all) ? "10G" : "",
    };
  },
  server: (name, all) => {
    const form = first(all, /\b([1-4])U\b/i);
    return { form: form ? `${form}U` : "", memory: first(all, /\b(DDR[345])\b/i).toUpperCase() };
  },
};

const TEXT: Record<string, Partial<Category>> = {
  "network-switch": {
    parent: "Networking",
    parentHref: "/networking",
    headline: "Network",
    accent: "Switches",
    description: "Unmanaged, managed and Gigabit switches for offices, ISPs and data centers, from trusted brands.",
    heroImage: "/image/slider-dcore/group-switches.webp",
    filters: [
      { key: "price", label: "Price", on: true },
      { key: "brand", label: "Brand", on: true },
      { key: "ports", label: "Ports", on: true },
      { key: "poe", label: "PoE", on: true },
      { key: "management", label: "Management", on: true },
      { key: "speed", label: "Top Speed", on: true },
      { key: "stock", label: "In stock only", on: true },
    ],
    quick: [
      { label: "PoE", field: "poe", value: "Yes" },
      { label: "Managed", field: "management", value: "Managed" },
      { label: "24-Port", field: "ports", value: "24 Port" },
      { label: "48-Port", field: "ports", value: "48 Port" },
      { label: "10G", field: "speed", value: "10G" },
    ],
    advisor: { on: true, title: "Not sure which switch you need?", text: "Tell us how many users, cameras or access points you have. Our team will suggest a suitable model." },
    guideTitle: "How to Choose a Switch",
    guide: [
      { title: "Count the ports", text: "Add up computers, cameras, access points and phones, then keep some ports free for growth." },
      { title: "Check PoE power", text: "If the switch powers cameras or access points, compare their total draw with its PoE budget." },
      { title: "Managed or unmanaged", text: "Choose a managed switch when you need VLANs, monitoring or traffic control." },
      { title: "Plan the uplink", text: "SFP or SFP+ ports help with fiber links and faster connections between switches." },
    ],
    solutions: ["Office Networking", "ISP & FTTx", "Server Room & Data Center"],
  },
  olt: {
    parent: "FTTx Solution",
    parentHref: "/fttx-solution",
    headline: "Optical Line",
    accent: "Terminals",
    description: "EPON and GPON OLTs to build and grow a fiber access network, from small areas to large ISP nodes.",
    filters: [
      { key: "price", label: "Price", on: true },
      { key: "pon", label: "PON Type", on: true },
      { key: "ponports", label: "PON Ports", on: true },
      { key: "uplink", label: "Uplink", on: true },
      { key: "brand", label: "Brand", on: true },
      { key: "stock", label: "In stock only", on: true },
    ],
    quick: [
      { label: "GPON", field: "pon", value: "GPON" },
      { label: "EPON", field: "pon", value: "EPON" },
      { label: "8-Port", field: "ponports", value: "8 Port" },
      { label: "10G Uplink", field: "uplink", value: "10G" },
    ],
    advisor: { on: true, title: "Planning a FTTx network?", text: "Tell us your expected subscribers and area. Our team will help you size the OLT, splitters and ONUs." },
    guideTitle: "How to Choose an OLT",
    guide: [
      { title: "EPON or GPON", text: "Match the technology to your ONUs and to the speed you plan to sell." },
      { title: "Count subscribers", text: "The number of PON ports and the split ratio decide how many users one OLT can serve." },
      { title: "Size the uplink", text: "Check that the uplink ports are fast enough for your total bandwidth." },
      { title: "Plan the power", text: "A backup supply or dual power input keeps the node running." },
    ],
    solutions: ["ISP & FTTx", "Power Backup"],
  },
  server: {
    parent: "Server & Storage",
    parentHref: "/server-and-storage",
    headline: "Rack",
    accent: "Servers",
    description: "Rack servers for business applications, virtualization and data centers, with parts and configuration support.",
    filters: [
      { key: "price", label: "Price", on: true },
      { key: "brand", label: "Brand", on: true },
      { key: "form", label: "Form Factor", on: true },
      { key: "memory", label: "Memory Type", on: true },
      { key: "stock", label: "In stock only", on: true },
    ],
    quick: [
      { label: "1U", field: "form", value: "1U" },
      { label: "2U", field: "form", value: "2U" },
      { label: "DDR4", field: "memory", value: "DDR4" },
      { label: "Dell", field: "brand", value: "Dell" },
    ],
    advisor: { on: true, title: "Need a server configured for you?", text: "Tell us your workload and budget. Our team will suggest processors, memory and storage." },
    guideTitle: "How to Choose a Server",
    guide: [
      { title: "Know the workload", text: "Databases, virtual machines and file storage need different processors, memory and disks." },
      { title: "Pick the size", text: "1U saves rack space; 2U usually gives more room for disks and cards." },
      { title: "Plan memory and storage", text: "Leave free slots and drive bays for later upgrades." },
      { title: "Protect it", text: "Use RAID, redundant power and a UPS for services that must stay online." },
    ],
    solutions: ["Server Room & Data Center", "Power Backup"],
  },
};

export function seed(): Seed {
  const categories: Category[] = [];
  const products: Product[] = [];
  for (const [slug, text] of Object.entries(TEXT)) {
    const data = getCategory([slug])!.data;
    const availability = data.filters.find((f) => f.code === "q");
    const stocked = new Set(availability?.type === "checkbox" ? availability.options.find((o) => o.label === "In Stock")?.ids : []);
    categories.push({ ...newCategory(), faq: COMMON_FAQ, ...text, slug, name: data.heading, seoTitle: data.meta.title, seoDescription: data.meta.description });
    const number = (s: string | null) => Number((s ?? "").replace(/[^\d.]/g, "")) || null;
    for (const p of data.products) {
      if (!p.image) continue;
      products.push({
        id: p.id,
        category: slug,
        name: p.name,
        href: p.href,
        image: p.image.src,
        brand: p.brand?.name ?? "",
        model: p.model ?? "",
        price: p.requestPrice ? null : number(p.price),
        oldPrice: number(p.oldPrice),
        inStock: stocked.has(p.id),
        // the model and the warranty have their own places
        features: p.features.filter((f) => !/^(model|warranty)\s*:/i.test(f)).slice(0, 4),
        specs: SPECS[slug](p.name, `${p.name} ${p.features.join(" ")}`),
      });
    }
  }
  return { categories, products };
}

// brand logos by name, for the brand strip
export const brandLogos = (): Record<string, string> => Object.fromEntries(home.brands.map((b) => [b.name.toLowerCase(), b.image.src]));
export const parents = () => home.menu.map((m) => ({ name: m.label, href: m.href }));
