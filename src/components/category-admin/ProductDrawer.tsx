"use client";
import { useState } from "react";
import { save } from "@/lib/cat-admin/store";
import { BUILT_IN, choices, type Category, type Product } from "@/lib/cat-admin/types";
import { Check, Drawer, Field, ImageField, input, Section } from "./fields";

export default function ProductDrawer({ product, isNew, categories, products, onClose }: { product: Product; isNew: boolean; categories: Category[]; products: Product[]; onClose: () => void }) {
  const [p, setP] = useState(product);
  const [features, setFeatures] = useState(product.features.join("\n"));
  const [error, setError] = useState("");
  const set = (patch: Partial<Product>) => setP((x) => ({ ...x, ...patch }));
  // the specification fields follow the chosen category
  const category = categories.find((c) => c.slug === p.category);
  const specs = category?.filters.filter((f) => !BUILT_IN.includes(f.key)) ?? [];
  const same = products.filter((x) => x.category === p.category);
  const brands = [...new Set(products.map((x) => x.brand).filter(Boolean))].sort();
  const amount = (v: string) => (v === "" ? null : Math.max(0, Number(v)) || null);

  const submit = () => {
    if (!p.name.trim()) return setError("The product needs a name.");
    if (!category) return setError("Choose a category.");
    const next = { ...p, name: p.name.trim(), features: features.split("\n").map((f) => f.trim()).filter(Boolean) };
    const ok = save((s) => ({ ...s, products: { ...s.products, [next.id]: next } }));
    if (!ok) return setError("The browser has no room left. Use smaller or fewer uploaded images.");
    onClose();
  };

  return (
    <Drawer title={isNew ? "Add Product" : "Edit Product"} dirty={JSON.stringify(p) !== JSON.stringify(product) || features !== product.features.join("\n")} error={error} onSave={submit} onClose={onClose}>
      <Section title="Product" open>
        <Field label="Product name *">
          <input name="name" value={p.name} onChange={(e) => set({ name: e.target.value })} className={input} />
        </Field>
        <Field label="Category *" hint="The specification fields below change with the category.">
          <select name="category" value={p.category} onChange={(e) => set({ category: e.target.value })} className={input}>
            <option value="">Choose a category</option>
            {categories.map((c) => (
              <option key={c.slug} value={c.slug}>
                {c.name}
              </option>
            ))}
          </select>
        </Field>
        <div className="grid grid-cols-2 gap-[10px] max-[520px]:grid-cols-1">
          <Field label="Brand">
            <input name="brand" list="admin-brands" value={p.brand} onChange={(e) => set({ brand: e.target.value })} className={input} />
            <datalist id="admin-brands">
              {brands.map((b) => (
                <option key={b} value={b} />
              ))}
            </datalist>
          </Field>
          <Field label="Model">
            <input name="model" value={p.model} onChange={(e) => set({ model: e.target.value })} className={input} />
          </Field>
          <Field label="Price (৳)" hint="Empty: Call for Price">
            <input name="price" type="number" min={0} value={p.price ?? ""} onChange={(e) => set({ price: amount(e.target.value) })} className={input} />
          </Field>
          <Field label="Old price (৳)">
            <input name="oldPrice" type="number" min={0} value={p.oldPrice ?? ""} onChange={(e) => set({ oldPrice: amount(e.target.value) })} className={input} />
          </Field>
        </div>
        <Check label="In stock" checked={p.inStock} onChange={(inStock) => set({ inStock })} />
        <ImageField label="Product image" side={500} value={p.image} onChange={(image) => set({ image })} />
      </Section>

      <Section key={p.category} title="Specifications (used by the filters)" note={category ? `Fields of “${category.name}”` : "Choose a category first"} open>
        {category && specs.length === 0 && <p className="text-[13px] text-[#64748b]">This category has no own filter yet. Add one in the category drawer.</p>}
        <div className="grid grid-cols-2 gap-[10px] max-[520px]:grid-cols-1">
          {specs.map((f) => (
            <Field key={f.key} label={f.label}>
              <input name={`spec-${f.key}`} list={`spec-${f.key}`} value={p.specs[f.key] ?? ""} onChange={(e) => set({ specs: { ...p.specs, [f.key]: e.target.value } })} className={input} />
              <datalist id={`spec-${f.key}`}>
                {choices(same, f.key).map(([v]) => (
                  <option key={v} value={v} />
                ))}
              </datalist>
            </Field>
          ))}
        </div>
      </Section>

      <Section title="Features" note="Short lines shown on the card and in the table">
        <textarea aria-label="Features, one per line" rows={6} value={features} onChange={(e) => setFeatures(e.target.value)} placeholder="One feature per line" className={input} />
      </Section>
    </Drawer>
  );
}
