"use client";
/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { useState } from "react";
import { resetAll, save, useCatalog } from "@/lib/cat-admin/store";
import { money, newCategory, type Category, type Product, type Seed } from "@/lib/cat-admin/types";
import CategoryDrawer from "./CategoryDrawer";
import { ghost, input, primary, small } from "./fields";
import ProductDrawer from "./ProductDrawer";

const card = "rounded-[12px] border border-[#e2e8f0] bg-white";
const PAGE = 20;

type Editing = { kind: "category"; value: Category; isNew: boolean } | { kind: "product"; value: Product; isNew: boolean } | null;

export default function AdminApp({ seed, parentList }: { seed: Seed; parentList: { name: string; href: string }[] }) {
  const { categories, products, ready } = useCatalog(seed);
  const [tab, setTab] = useState<"categories" | "products">("categories");
  const [editing, setEditing] = useState<Editing>(null);
  const [only, setOnly] = useState("");
  const [search, setSearch] = useState("");
  const [limit, setLimit] = useState(PAGE);

  if (!ready) return <p className="p-[40px] text-center">Loading…</p>;

  const found = products.filter((p) => (!only || p.category === only) && `${p.name} ${p.brand} ${p.model}`.toLowerCase().includes(search.toLowerCase()));
  const addProduct = (category: string) =>
    setEditing({ kind: "product", isNew: true, value: { id: `new-${Date.now().toString(36)}`, category, name: "", href: "", image: "", brand: "", model: "", price: null, oldPrice: null, inStock: true, features: [], specs: {} } });

  const removeCategory = (c: Category) => {
    if (!window.confirm(`Delete the category "${c.name}"? Its products stay, without a category.`)) return;
    save((s) => {
      const rest = { ...s.categories };
      delete rest[c.slug];
      return { ...s, categories: rest, removedCategories: [...s.removedCategories, c.slug] };
    });
  };
  const removeProduct = (p: Product) => {
    if (!window.confirm(`Delete the product "${p.name}"?`)) return;
    save((s) => {
      const rest = { ...s.products };
      delete rest[p.id];
      return { ...s, products: rest, removedProducts: [...s.removedProducts, p.id] };
    });
  };

  // everything as one file, for the developer who builds the backend
  const download = () => {
    const url = URL.createObjectURL(new Blob([JSON.stringify({ categories, products }, null, 2)], { type: "application/json" }));
    const a = document.createElement("a");
    a.href = url;
    a.download = "dcore-categories.json";
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-[#f1f5f9] text-left text-[#0f172a]">
      <header className="bg-[#04243a] text-white">
        <div className="mx-auto flex w-full max-w-[1180px] flex-wrap items-center justify-between gap-[10px] px-[15px] py-[12px]">
          <div className="flex items-center gap-[12px]">
            <img src="/image/logo/dcore-light.png" alt="D CORE Solutions" className="h-[38px] w-auto" />
            <b className="text-[17px]">Category Admin</b>
          </div>
          <div className="flex flex-wrap gap-[8px]">
            <button type="button" onClick={download} className={ghost}>
              Download data
            </button>
            <button
              type="button"
              onClick={() => window.confirm("Remove all your changes and bring back the starting data?") && resetAll()}
              className={ghost}
            >
              Reset demo
            </button>
            <Link href="/category-demo" className={`${primary} flex items-center`}>
              View Website
            </Link>
          </div>
        </div>
      </header>
      <p className="border-b border-[#f1dfb5] bg-[#fff6e5] px-[15px] py-[7px] text-center text-[13px] font-bold text-[#7a4c00]">
        Front-end demo: there is no login and no server. Changes are saved only in this browser.
      </p>

      <main className="mx-auto w-full max-w-[1180px] px-[15px] py-[20px]">
        <div className="mb-[16px] flex flex-wrap items-center justify-between gap-[10px]">
          <div role="tablist" className="flex gap-[4px] rounded-[10px] bg-[#e2e8f0] p-[4px]">
            {(["categories", "products"] as const).map((t) => (
              <button key={t} type="button" role="tab" aria-selected={tab === t} onClick={() => setTab(t)} className={`h-[36px] cursor-pointer rounded-[8px] px-[16px] text-[13px] font-bold capitalize ${tab === t ? "bg-white text-[#0189bc] shadow-sm" : "text-[#475569]"}`}>
                {t} ({t === "categories" ? categories.length : products.length})
              </button>
            ))}
          </div>
          {tab === "categories" ? (
            <button type="button" onClick={() => setEditing({ kind: "category", isNew: true, value: newCategory() })} className={primary}>
              + Add Category
            </button>
          ) : (
            <button type="button" onClick={() => addProduct(only)} className={primary}>
              + Add Product
            </button>
          )}
        </div>

        {tab === "categories" ? (
          <ul className="flex flex-col gap-[10px]">
            {categories.map((c) => {
              const own = products.filter((p) => p.category === c.slug);
              const image = c.heroImage || own.find((p) => p.image)?.image;
              return (
                <li key={c.slug} className={`${card} flex flex-wrap items-center gap-[14px] p-[12px]`}>
                  <span className="flex size-[68px] flex-none items-center justify-center overflow-hidden rounded-[10px] bg-[#e0f2fe] text-[11px] text-[#64748b]">
                    {image ? <img src={image} alt="" className="max-h-full max-w-full object-contain" /> : "No image"}
                  </span>
                  <div className="min-w-[180px] flex-1">
                    <b className="block text-[15px] leading-[22px]">{c.name}</b>
                    <span className="block text-[12px] leading-[18px] font-normal break-all text-[#64748b]">
                      {c.parent || "No parent"} · /category-demo/{c.slug}
                    </span>
                    <span className="block text-[12px] leading-[18px] font-normal text-[#64748b]">
                      {own.length} products · Filters: {c.filters.filter((f) => f.on).map((f) => f.label).join(", ") || "none"}
                    </span>
                  </div>
                  <button
                    type="button"
                    aria-pressed={c.on}
                    onClick={() => save((s) => ({ ...s, categories: { ...s.categories, [c.slug]: { ...c, on: !c.on } } }))}
                    className={`cursor-pointer rounded-full px-[12px] text-[12px] leading-[26px] font-bold ${c.on ? "bg-[#dcfce7] text-[#166534]" : "bg-[#e2e8f0] text-[#475569]"}`}
                  >
                    {c.on ? "Visible" : "Hidden"}
                  </button>
                  <div className="flex gap-[6px]">
                    <button
                      type="button"
                      onClick={() => {
                        setOnly(c.slug);
                        setLimit(PAGE);
                        setTab("products");
                      }}
                      className={small}
                    >
                      Products
                    </button>
                    <Link href={`/category-demo/${c.slug}`} className={small}>
                      View
                    </Link>
                    <button type="button" onClick={() => setEditing({ kind: "category", isNew: false, value: c })} className={`${small} !border-[#01aef1] !bg-[#01aef1] !text-white`}>
                      Edit
                    </button>
                    <button type="button" onClick={() => removeCategory(c)} className={`${small} !text-[#dc2626]`}>
                      Delete
                    </button>
                  </div>
                </li>
              );
            })}
          </ul>
        ) : (
          <>
            <div className="mb-[12px] grid grid-cols-[260px_1fr] gap-[10px] max-[640px]:grid-cols-1">
              <select
                aria-label="Show category"
                value={only}
                onChange={(e) => {
                  setOnly(e.target.value);
                  setLimit(PAGE);
                }}
                className={input}
              >
                <option value="">All categories</option>
                {categories.map((c) => (
                  <option key={c.slug} value={c.slug}>
                    {c.name}
                  </option>
                ))}
              </select>
              <input aria-label="Search products" placeholder="Search by name, brand or model" value={search} onChange={(e) => setSearch(e.target.value)} className={input} />
            </div>
            <ul className={`${card} divide-y divide-[#e2e8f0]`}>
              {found.slice(0, limit).map((p) => (
                <li key={p.id} className="flex flex-wrap items-center gap-[12px] p-[10px]">
                  <img src={p.image || "/image/no-image.svg"} alt="" className="size-[52px] flex-none rounded-[8px] border border-[#e2e8f0] bg-white object-contain" />
                  <div className="min-w-[180px] flex-1">
                    <b className="line-clamp-1 text-[13px] leading-[20px]">{p.name}</b>
                    <span className="block text-[12px] leading-[18px] font-normal text-[#64748b]">
                      {categories.find((c) => c.slug === p.category)?.name ?? "No category"} · {p.brand || "No brand"} · {p.price ? money(p.price) : "Call for Price"} · {p.inStock ? "In stock" : "Out of stock"}
                    </span>
                  </div>
                  <div className="flex gap-[6px]">
                    <button type="button" onClick={() => setEditing({ kind: "product", isNew: false, value: p })} className={`${small} !border-[#01aef1] !bg-[#01aef1] !text-white`}>
                      Edit
                    </button>
                    <button type="button" onClick={() => removeProduct(p)} className={`${small} !text-[#dc2626]`}>
                      Delete
                    </button>
                  </div>
                </li>
              ))}
              {found.length === 0 && <li className="p-[24px] text-center text-[13px] text-[#64748b]">No product here yet.</li>}
            </ul>
            {found.length > limit && (
              <div className="mt-[12px] text-center">
                <button type="button" onClick={() => setLimit(limit + PAGE)} className={ghost}>
                  Show more ({found.length - limit} left)
                </button>
              </div>
            )}
          </>
        )}
      </main>

      {editing?.kind === "category" && (
        <CategoryDrawer category={editing.value} isNew={editing.isNew} taken={categories.map((c) => c.slug)} products={products} parentList={parentList} onClose={() => setEditing(null)} />
      )}
      {editing?.kind === "product" && <ProductDrawer product={editing.value} isNew={editing.isNew} categories={categories} products={products} onClose={() => setEditing(null)} />}
    </div>
  );
}
