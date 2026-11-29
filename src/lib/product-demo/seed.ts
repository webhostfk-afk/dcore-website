import { getProduct } from "@/lib/products";
import { allCategorySlugs, getCategory } from "@/lib/categories";
import type { ErpProduct, SpecGroup } from "./types";

// Fills ErpProduct from the shop's own data files. THIS FILE IS THE ONLY PART TO REPLACE when the ERP API is connected.
// Everything marked SAMPLE is not in the shop's data and has to come from the ERP (or be removed).

const num = (s: string | null | undefined) => Number((s ?? "").replace(/[^\d.]/g, "")) || 0;
const strip = (s: string) => s.replace(/<[^>]+>/g, " ").replace(/&amp;/g, "&").replace(/\s+/g, " ").trim();

// "Ports: 24 × Gigabit" lines become rows of a spec table; the grouping is by keywords of the name
const GROUPS: [string, RegExp][] = [
  ["Ports & Interfaces", /port|uplink|interface|sfp|slot|usb|lan|wan|antenna/i],
  ["Performance", /speed|capacity|throughput|rate|bandwidth|memory|processor|cpu|storage|ram|flash|performance|buffer/i],
  ["Power", /power|poe|battery|voltage|watt|input|output|supply/i],
  ["Management & Features", /manage|layer|routing|vlan|qos|protocol|standard|support|security|feature|type|mode|wireless/i],
  ["Physical & Warranty", /mount|size|dimension|weight|form|color|material|warranty|origin|cooling|temperature/i],
];

function specsFrom(lines: string[]): SpecGroup[] {
  const groups = new Map<string, SpecGroup>();
  for (const line of lines) {
    const m = /^([^:：]{2,40})\s*[:：]\s*(.+)$/.exec(line.trim());
    if (!m || /^(model|warranty)$/i.test(m[1].trim())) continue;
    const name = (GROUPS.find(([, re]) => re.test(m[1]))?.[0] ?? "General");
    if (!groups.has(name)) groups.set(name, { name, rows: [] });
    groups.get(name)!.rows.push({ name: m[1].trim(), value: m[2].trim() });
  }
  const order = [...GROUPS.map(([n]) => n), "General"];
  return [...groups.values()].sort((a, b) => order.indexOf(a.name) - order.indexOf(b.name));
}

// the category of a product: the deepest category that lists it
function categoryOf(id: string) {
  let found: { slug: string[]; heading: string } | null = null;
  for (const slug of allCategorySlugs().sort((a, b) => a.length - b.length)) {
    const c = getCategory(slug);
    if (c?.data.products.some((p) => p.id === id)) found = { slug, heading: c.data.heading };
  }
  return found;
}

// SAMPLE texts. The ERP has no such fields yet; the page shows each only when it is filled.
const SOLUTION_BY_PARENT: Record<string, string[]> = {
  Networking: ["Office Networking", "ISP & FTTx"],
  "Server & Storage": ["Server Room & Data Center", "Power Backup"],
  "FTTx Solution": ["ISP & FTTx"],
  "UPS & IPS": ["Power Backup"],
};
const BULK = "Buying 10 or more? Ask for a project price. We prepare one quotation for all your models.";

export function erpProduct(slug: string[]): ErpProduct | null {
  const data = getProduct(slug);
  if (!data) return null;
  const v = data.view;
  const cat = categoryOf(data.id);
  const catData = cat ? getCategory(cat.slug)?.data : null;
  const listed = catData?.products.find((p) => p.id === data.id);
  const features = (v.features?.items ?? []).map((i) => strip(i.h));
  const warranty = features.find((f) => /^warranty/i.test(f))?.replace(/^warranty\s*:\s*/i, "") ?? "";
  const desc = v.tabs.find((t) => t.kind === "description")?.html ?? "";
  const parent = data.breadcrumb.length > 2 ? data.breadcrumb[1] : null;
  const stat = (label: string) => v.stats.find((s) => s.label.startsWith(label))?.value ?? "";
  const price = num(v.price.new || v.price.single);
  const model = stat("Model") || listed?.model || "";
  const out = v.labels.some((l) => l.out) || /out of stock/i.test(stat("Status"));
  const decode = (s: string) => decodeURIComponent(s);
  const parentName = parent?.label ?? "";

  return {
    id: data.id,
    sku: `EX${data.id.padStart(6, "0")}`,
    slug: slug[slug.length - 1],
    name: v.title,
    model: model.replace(/^model\s*:\s*/i, ""),
    mpns: [],
    brand: stat("Brands") || listed?.brand?.name || "",
    category: cat?.heading ?? "",
    category_href: cat ? `/${cat.slug.join("/")}` : "",
    parent_category: parentName,
    parent_category_href: parent?.href ?? "",
    short_description: strip(desc).slice(0, 220),
    description: desc,
    price,
    compare_at_price: num(v.price.old) || num(listed?.oldPrice) || null,
    stock: out ? 0 : 10,
    track_quantity: true,
    stock_status: out ? "out_of_stock" : "in_stock",
    warranty,
    origin: "",
    tags: (v.tags?.links ?? []).map((l) => l.text).slice(0, 6),
    gallery: v.images.map((i) => decode(i.src)),
    video_urls: [],
    specs: specsFrom(features),
    digital_files: [], // the ERP's "Digital Files" section: datasheets and manuals
    qa: [],
    related_ids: data.related.flatMap((r) => r.products.map((p) => p.id)),
    seo_title: data.meta.title,
    seo_description: data.meta.description,
    bulk_note: BULK,
    solutions: SOLUTION_BY_PARENT[parentName] ?? SOLUTION_BY_PARENT[cat?.heading ?? ""] ?? [],
  };
}

// products of the same category, for the "More from this category" row (the ERP: catalog_product_related or the same category)
export function sameCategory(p: ErpProduct, n: number) {
  const slug = p.category_href.split("/").filter(Boolean);
  const list = (slug.length ? getCategory(slug)?.data.products : []) ?? [];
  const rest = list.filter((x) => x.id !== p.id && x.image);
  const i = list.findIndex((x) => x.id === p.id);
  return [...rest.slice(Math.max(0, i)), ...rest.slice(0, Math.max(0, i))].slice(0, n).map((x) => ({
    id: x.id,
    name: x.name,
    href: x.href,
    image: x.image!.src,
    price: x.requestPrice ? 0 : num(x.price),
    compare_at_price: num(x.oldPrice) || null,
    brand: x.brand?.name ?? "",
  }));
}

