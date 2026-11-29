"use client";
import { useState } from "react";
import { SOLUTIONS } from "@/components/demo/demo-data";
import { save } from "@/lib/cat-admin/store";
import { BUILT_IN, choices, orderedBrands, slugify, type Category, type Pair, type Product } from "@/lib/cat-admin/types";
import { Check, Drawer, Field, ghost, ImageField, input, moved, Order, Section } from "./fields";

const FULL = "The browser has no room left. Use smaller or fewer uploaded images.";

// a list of title + text rows (buying guide, questions)
function Pairs({ list, onChange, first, second, add }: { list: Pair[]; onChange: (l: Pair[]) => void; first: string; second: string; add: string }) {
  const set = (i: number, patch: Partial<Pair>) => onChange(list.map((x, k) => (k === i ? { ...x, ...patch } : x)));
  return (
    <>
      {list.map((x, i) => (
        <div key={i} className="flex items-start gap-[8px] rounded-[8px] bg-[#f1f5f9] p-[8px]">
          <div className="flex min-w-0 flex-1 flex-col gap-[6px]">
            <input aria-label={`${first} ${i + 1}`} placeholder={first} value={x.title} onChange={(e) => set(i, { title: e.target.value })} className={input} />
            <textarea aria-label={`${second} ${i + 1}`} placeholder={second} rows={2} value={x.text} onChange={(e) => set(i, { text: e.target.value })} className={input} />
          </div>
          <Order i={i} count={list.length} move={(s) => onChange(moved(list, i, s))} remove={() => onChange(list.filter((_, k) => k !== i))} />
        </div>
      ))}
      <button type="button" onClick={() => onChange([...list, { title: "", text: "" }])} className={ghost}>
        + {add}
      </button>
    </>
  );
}

export default function CategoryDrawer({
  category,
  isNew,
  taken,
  products,
  parentList,
  onClose,
}: {
  category: Category;
  isNew: boolean;
  taken: string[];
  products: Product[];
  parentList: { name: string; href: string }[];
  onClose: () => void;
}) {
  const [c, setC] = useState(category);
  const [error, setError] = useState("");
  const [newFilter, setNewFilter] = useState("");
  const [typedSlug, setTypedSlug] = useState(false);
  const set = (patch: Partial<Category>) => setC((x) => ({ ...x, ...patch }));
  const own = products.filter((p) => p.category === category.slug && category.slug);
  const brands = orderedBrands(c, own);
  const specs = c.filters.filter((f) => !BUILT_IN.includes(f.key));

  const addFilter = () => {
    const label = newFilter.trim();
    const key = slugify(label).replace(/-/g, "");
    if (!key) return setError("Write a filter name in English letters or numbers.");
    if (c.filters.some((f) => f.key === key)) return setError("This filter exists already.");
    set({ filters: [...c.filters, { key, label, on: true }] });
    setNewFilter("");
    setError("");
  };

  const submit = () => {
    const name = c.name.trim();
    const slug = isNew ? slugify(c.slug || name) : c.slug;
    if (!name) return setError("The category needs a name.");
    if (!slug) return setError("Write the address (URL) in English letters or numbers.");
    if (isNew && taken.includes(slug)) return setError(`The address "${slug}" is used by another category.`);
    const next = { ...c, name, slug };
    const ok = save((s) => ({ ...s, categories: { ...s.categories, [slug]: next }, removedCategories: s.removedCategories.filter((x) => x !== slug) }));
    if (!ok) return setError(FULL);
    onClose();
  };

  return (
    <Drawer title={isNew ? "Add Category" : `Edit: ${category.name}`} dirty={JSON.stringify(c) !== JSON.stringify(category)} error={error} onSave={submit} onClose={onClose}>
      <Section title="General" note="Name, address, parent and status" open>
        <Field label="Category name *">
          <input name="name" value={c.name} onChange={(e) => set({ name: e.target.value, ...(isNew && !typedSlug ? { slug: slugify(e.target.value) } : {}) })} className={input} />
        </Field>
        <Field label="Address (URL)" hint={isNew ? `/category-demo/${c.slug || "…"}` : "The address cannot be changed after the category is made."}>
          <input
            name="slug"
            value={c.slug}
            disabled={!isNew}
            onChange={(e) => {
              setTypedSlug(true);
              set({ slug: e.target.value });
            }}
            className={input}
          />
        </Field>
        <Field label="Parent category">
          <select
            name="parent"
            value={c.parent}
            onChange={(e) => set({ parent: e.target.value, parentHref: parentList.find((p) => p.name === e.target.value)?.href ?? "" })}
            className={input}
          >
            <option value="">None</option>
            {parentList.map((p) => (
              <option key={p.href}>{p.name}</option>
            ))}
          </select>
        </Field>
        <Check label="Category is visible" checked={c.on} onChange={(on) => set({ on })} />
      </Section>

      <Section title="Hero banner" note="Headline, description, image and buttons">
        <div className="grid grid-cols-2 gap-[10px] max-[520px]:grid-cols-1">
          <Field label="Headline (white)">
            <input name="headline" value={c.headline} placeholder={c.name} onChange={(e) => set({ headline: e.target.value })} className={input} />
          </Field>
          <Field label="Headline (blue part)">
            <input name="accent" value={c.accent} onChange={(e) => set({ accent: e.target.value })} className={input} />
          </Field>
        </div>
        <Field label="Short description">
          <textarea name="description" rows={3} value={c.description} onChange={(e) => set({ description: e.target.value })} className={input} />
        </Field>
        <ImageField label="Banner image" side={900} value={c.heroImage} onChange={(heroImage) => set({ heroImage })} hint="A PNG or WebP without background looks best. Empty: photos of the first three products are used." />
        <div className="grid grid-cols-2 gap-[10px] max-[520px]:grid-cols-1">
          <Field label="Quote button text" hint="Empty hides the button">
            <input name="quoteLabel" value={c.quoteLabel} onChange={(e) => set({ quoteLabel: e.target.value })} className={input} />
          </Field>
          <Field label="WhatsApp button text" hint="Empty hides the button">
            <input name="talkLabel" value={c.talkLabel} onChange={(e) => set({ talkLabel: e.target.value })} className={input} />
          </Field>
        </div>
      </Section>

      <Section title="Brand strip" note="Brands come from the products of this category">
        <Check label="Show the brand strip" checked={c.showBrands} onChange={(showBrands) => set({ showBrands })} />
        {brands.length === 0 && <p className="text-[13px] text-[#64748b]">Brands appear here when products are added to this category.</p>}
        {brands.map((b, i) => (
          <div key={b} className="flex items-center justify-between gap-[8px]">
            <Check label={b} checked={!c.hiddenBrands.includes(b)} onChange={(on) => set({ hiddenBrands: on ? c.hiddenBrands.filter((x) => x !== b) : [...c.hiddenBrands, b] })} />
            <Order i={i} count={brands.length} move={(s) => set({ brandOrder: moved(brands, i, s) })} />
          </div>
        ))}
      </Section>

      <Section title="Filters" note="Which filters the page shows, and in which order">
        <p className="rounded-[8px] bg-[#e0f4fe] px-[10px] py-[8px] text-[12px] leading-[18px] text-[#075985]">
          Price, Brand and Stock work by themselves. For your own filter (for example “Ports”), add it here, then give each product its value in the product drawer. The choices on the page are counted from
          those values.
        </p>
        {c.filters.map((f, i) => {
          const found = BUILT_IN.includes(f.key) ? null : choices(own, f.key);
          const setF = (patch: object) => set({ filters: c.filters.map((x, k) => (k === i ? { ...x, ...patch } : x)) });
          return (
            <div key={f.key} className="flex items-start gap-[8px]">
              <input type="checkbox" aria-label={`Show filter ${f.label}`} checked={f.on} onChange={(e) => setF({ on: e.target.checked })} className="mt-[11px] size-[16px] flex-none accent-[#01aef1]" />
              <div className="min-w-0 flex-1">
                <input aria-label={`Name of filter ${i + 1}`} value={f.label} onChange={(e) => setF({ label: e.target.value })} className={input} />
                <span className="block truncate text-[12px] leading-[18px] text-[#64748b]">{found ? (found.length ? found.map(([v, n]) => `${v} (${n})`).join(", ") : "No product has a value yet") : "Automatic"}</span>
              </div>
              <Order i={i} count={c.filters.length} move={(s) => set({ filters: moved(c.filters, i, s) })} remove={BUILT_IN.includes(f.key) ? undefined : () => set({ filters: c.filters.filter((_, k) => k !== i) })} />
            </div>
          );
        })}
        <div className="flex gap-[8px]">
          <input
            aria-label="New filter name"
            placeholder="New filter name, e.g. Warranty"
            value={newFilter}
            onChange={(e) => setNewFilter(e.target.value)}
            onKeyDown={(e) => {
              if (e.key !== "Enter") return;
              e.preventDefault();
              addFilter();
            }}
            className={input}
          />
          <button type="button" onClick={addFilter} className={`${ghost} flex-none`}>
            + Add filter
          </button>
        </div>
      </Section>

      <Section title="Quick pick buttons" note="Buttons above the product list">
        {c.quick.map((q, i) => {
          const setQ = (patch: object) => set({ quick: c.quick.map((x, k) => (k === i ? { ...x, ...patch } : x)) });
          return (
            <div key={i} className="flex items-start gap-[8px] rounded-[8px] bg-[#f1f5f9] p-[8px]">
              <div className="grid min-w-0 flex-1 grid-cols-3 gap-[6px] max-[520px]:grid-cols-1">
                <input aria-label={`Button text ${i + 1}`} placeholder="Button text" value={q.label} onChange={(e) => setQ({ label: e.target.value })} className={input} />
                <select aria-label={`Button rule ${i + 1}`} value={q.field} onChange={(e) => setQ({ field: e.target.value, value: "" })} className={input}>
                  <option value="name">Name contains</option>
                  <option value="brand">Brand is</option>
                  {specs.map((f) => (
                    <option key={f.key} value={f.key}>
                      {f.label} is
                    </option>
                  ))}
                </select>
                <input aria-label={`Button value ${i + 1}`} placeholder="Value" list={`quick-${i}`} value={q.value} onChange={(e) => setQ({ value: e.target.value })} className={input} />
                <datalist id={`quick-${i}`}>
                  {q.field !== "name" && choices(own, q.field).map(([v]) => <option key={v} value={v} />)}
                </datalist>
              </div>
              <Order i={i} count={c.quick.length} move={(s) => set({ quick: moved(c.quick, i, s) })} remove={() => set({ quick: c.quick.filter((_, k) => k !== i) })} />
            </div>
          );
        })}
        <button type="button" onClick={() => set({ quick: [...c.quick, { label: "", field: "name", value: "" }] })} className={ghost}>
          + Add button
        </button>
      </Section>

      <Section title="Help card" note="“Not sure which one you need?”">
        <Check label="Show the help card" checked={c.advisor.on} onChange={(on) => set({ advisor: { ...c.advisor, on } })} />
        <Field label="Title">
          <input name="advisorTitle" value={c.advisor.title} onChange={(e) => set({ advisor: { ...c.advisor, title: e.target.value } })} className={input} />
        </Field>
        <Field label="Text">
          <textarea name="advisorText" rows={2} value={c.advisor.text} onChange={(e) => set({ advisor: { ...c.advisor, text: e.target.value } })} className={input} />
        </Field>
      </Section>

      <Section title="Buying guide" note="Leave empty to hide it">
        <Field label="Heading">
          <input name="guideTitle" value={c.guideTitle} placeholder={`How to Choose: ${c.name}`} onChange={(e) => set({ guideTitle: e.target.value })} className={input} />
        </Field>
        <Pairs list={c.guide} onChange={(guide) => set({ guide })} first="Step title" second="Step text" add="Add step" />
      </Section>

      <Section title="Common questions" note="Leave empty to hide them">
        <Pairs list={c.faq} onChange={(faq) => set({ faq })} first="Question" second="Answer" add="Add question" />
      </Section>

      <Section title="Related solutions">
        {SOLUTIONS.map((s) => (
          <Check key={s.title} label={s.title} checked={c.solutions.includes(s.title)} onChange={(on) => set({ solutions: on ? [...c.solutions, s.title] : c.solutions.filter((x) => x !== s.title) })} />
        ))}
      </Section>

      <Section title="SEO" note="Page title and description for search engines">
        <Field label="Meta title" hint={`${c.seoTitle.length} characters`}>
          <input name="seoTitle" value={c.seoTitle} onChange={(e) => set({ seoTitle: e.target.value })} className={input} />
        </Field>
        <Field label="Meta description" hint={`${c.seoDescription.length} characters`}>
          <textarea name="seoDescription" rows={3} value={c.seoDescription} onChange={(e) => set({ seoDescription: e.target.value })} className={input} />
        </Field>
      </Section>
    </Drawer>
  );
}
