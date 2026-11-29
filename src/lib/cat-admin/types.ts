// The data behind the category pages and the front-end admin. A backend would store and serve exactly these shapes.

export type Pair = { title: string; text: string };

// The filters of a category, in the order shown. "price", "brand" and "stock" are built in; every other key is a specification
// that the products of the category carry in `specs`.
export type FilterDef = { key: string; label: string; on: boolean };
export const BUILT_IN = ["price", "brand", "stock"];

// A quick pick button above the product list. field: "name" (the name contains the value), "brand" or a specification key.
export type QuickPick = { label: string; field: string; value: string };

export type Category = {
  slug: string;
  name: string;
  parent: string;
  parentHref: string;
  on: boolean;
  // hero
  headline: string;
  accent: string;
  description: string;
  heroImage: string; // empty: made from the photos of the first products
  quoteLabel: string;
  talkLabel: string;
  showBrands: boolean;
  brandOrder: string[];
  hiddenBrands: string[];
  filters: FilterDef[];
  quick: QuickPick[];
  advisor: Pair & { on: boolean };
  guideTitle: string;
  guide: Pair[];
  faq: Pair[]; // title = question, text = answer
  solutions: string[]; // titles of the related solutions
  seoTitle: string;
  seoDescription: string;
};

export type Product = {
  id: string;
  category: string; // slug
  name: string;
  href: string; // empty for products made in the demo admin: they have no product page
  image: string;
  brand: string;
  model: string;
  price: number | null; // null: call for price
  oldPrice: number | null;
  inStock: boolean;
  features: string[];
  specs: Record<string, string>;
};

export type Seed = { categories: Category[]; products: Product[] };

// what the admin has changed; kept in the visitor's browser
export type Saved = {
  categories: Record<string, Category>;
  products: Record<string, Product>;
  removedCategories: string[];
  removedProducts: string[];
};

export const NOTHING_SAVED: Saved = { categories: {}, products: {}, removedCategories: [], removedProducts: [] };

export function merge(seed: Seed, saved: Saved): Seed {
  const join = <T,>(base: T[], changes: Record<string, T>, removed: string[], key: (x: T) => string) => {
    const known = new Set(base.map(key));
    return [...base.map((x) => changes[key(x)] ?? x), ...Object.values(changes).filter((x) => !known.has(key(x)))].filter((x) => !removed.includes(key(x)));
  };
  return {
    categories: join(seed.categories, saved.categories, saved.removedCategories, (c) => c.slug),
    products: join(seed.products, saved.products, saved.removedProducts, (p) => p.id),
  };
}

export const money = (n: number) => `${n.toLocaleString("en-US")}৳`;
export const slugify = (s: string) =>
  s
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

const natural = new Intl.Collator("en", { numeric: true }).compare;

// the value of a product for a filter or quick pick
export const valueOf = (p: Product, key: string) => (key === "brand" ? p.brand : (p.specs[key] ?? ""));

// the choices of a filter, counted from the products
export function choices(products: Product[], key: string) {
  const count = new Map<string, number>();
  for (const p of products) {
    const v = valueOf(p, key);
    if (v) count.set(v, (count.get(v) ?? 0) + 1);
  }
  return [...count].sort((a, b) => natural(a[0], b[0]));
}

export const matches = (p: Product, q: QuickPick) =>
  q.field === "name" ? p.name.toLowerCase().includes(q.value.toLowerCase()) : valueOf(p, q.field).toLowerCase() === q.value.toLowerCase();

// brands of a category in the order chosen in the admin; new brands come last
export function orderedBrands(c: Category, products: Product[]) {
  const found = choices(products, "brand").map(([name]) => name);
  return [...c.brandOrder.filter((b) => found.includes(b)), ...found.filter((b) => !c.brandOrder.includes(b))];
}

export const COMMON_FAQ: Pair[] = [
  { title: "How do I get a quotation?", text: "Add the models you need to the quote list, set the quantities and send the request. You can also send the list on WhatsApp." },
  { title: "Do the products have a warranty?", text: "Products come with the manufacturer or supplier warranty. The period is shown in the product details." },
  { title: "Can you help me choose a model?", text: "Yes. Tell us what you need and our team will suggest suitable models." },
];

export const newCategory = (): Category => ({
  slug: "",
  name: "",
  parent: "",
  parentHref: "",
  on: true,
  headline: "",
  accent: "",
  description: "",
  heroImage: "",
  quoteLabel: "Get Bulk Quote",
  talkLabel: "Talk to Our Team",
  showBrands: true,
  brandOrder: [],
  hiddenBrands: [],
  filters: [
    { key: "price", label: "Price", on: true },
    { key: "brand", label: "Brand", on: true },
    { key: "stock", label: "In stock only", on: true },
  ],
  quick: [],
  advisor: { on: true, title: "Not sure which one you need?", text: "Tell us what you are planning and our team will suggest a suitable model." },
  guideTitle: "",
  guide: [],
  faq: COMMON_FAQ,
  solutions: [],
  seoTitle: "",
  seoDescription: "",
});
