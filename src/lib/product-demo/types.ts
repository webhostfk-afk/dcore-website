// The product as the demo ERP (C:\againsoft\demoerp, table catalog_products) keeps it. The page below reads only these fields,
// so when the ERP API is connected the page does not change: only `seed.ts` is replaced by a fetch.
// Names follow the ERP: compare_at_price, track_quantity, stock, warranty, origin, mpns, tags, gallery, digital files, specs in groups.

export type SpecRow = { name: string; value: string };
export type SpecGroup = { name: string; rows: SpecRow[] }; // attribute groups of the ERP's specification profile
export type DigitalFile = { file_name: string; url: string; mime_type: string; file_size: number };
export type Qa = { question: string; answer: string; customer_name: string };

export type ErpProduct = {
  id: string;
  sku: string;
  slug: string;
  name: string;
  model: string;
  mpns: string[];
  brand: string;
  category: string;
  category_href: string;
  parent_category: string;
  parent_category_href: string;
  short_description: string;
  description: string; // HTML written in the ERP
  price: number; // 0: call for price
  compare_at_price: number | null;
  stock: number;
  track_quantity: boolean;
  stock_status: string; // "", "in_stock", "out_of_stock", "pre_order"
  warranty: string;
  origin: string;
  tags: string[];
  gallery: string[]; // first one is the thumbnail
  video_urls: string[];
  specs: SpecGroup[];
  digital_files: DigitalFile[];
  qa: Qa[];
  related_ids: string[];
  seo_title: string;
  seo_description: string;
  // Company-wide texts that the ERP does not have yet, the front end shows them only when filled (see seed.ts BULK / SOLUTIONS)
  bulk_note: string;
  solutions: string[];
};

export const inStock = (p: ErpProduct) => (p.stock_status ? p.stock_status === "in_stock" : !p.track_quantity || p.stock > 0);
export const taka = (n: number) => `${n.toLocaleString("en-US")}৳`;
export const saving = (p: ErpProduct) => (p.compare_at_price && p.price && p.compare_at_price > p.price ? Math.round((1 - p.price / p.compare_at_price) * 100) : 0);
