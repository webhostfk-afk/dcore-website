"use client";
/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { useState } from "react";
import { PHONE, whatsapp } from "@/components/demo/demo-data";
import { useQuote } from "@/components/demo/Quote";
import { BUILT_IN, choices, matches, money, valueOf, type Category, type Product } from "@/lib/cat-admin/types";

const SORTS = [
  { id: "low", label: "Price: Low to High" },
  { id: "high", label: "Price: High to Low" },
  { id: "name", label: "Name: A to Z" },
];
const STEP = 12;
const FEW = 4; // with fewer products the filters and quick picks are not needed

const panel = "rounded-[14px] border border-[#d3e5f2] bg-white night:border-[#ffffff1f] night:bg-[#0b2e48]";
const muted = "text-[#4a6278] night:text-[#ffffffa6]";
const line = "border-t border-[#d3e5f2] night:border-[#ffffff1f]";
const field = "h-[40px] rounded-[10px] border border-[#c5dcec] bg-white px-[10px] text-[13px] text-[#04243a] outline-none focus:border-[#01aef1] night:border-[#ffffff26] night:bg-[#08263c] night:text-white";
const chip = (on: boolean) =>
  `flex-none cursor-pointer rounded-full border px-[18px] py-[7px] text-[13px] leading-[20px] font-bold whitespace-nowrap ${on ? "border-[#01aef1] bg-[#01aef1] text-white" : "border-[#c5dcec] bg-white text-[#04243a] hover:border-[#01aef1] night:border-[#ffffff26] night:bg-[#0b2e48] night:text-white"}`;
const addBtn = (on: boolean) =>
  `h-[38px] cursor-pointer rounded-[10px] text-[12px] font-bold uppercase ${on ? "bg-[#04243a] text-white night:bg-[#ffffff26]" : "bg-[#01aef1] text-white hover:bg-[#0189bc]"}`;
const price = (p: Product) => (p.price ? money(p.price) : "Call for Price");

function Stock({ ok }: { ok: boolean }) {
  return (
    <span className={`inline-flex items-center gap-[5px] text-[11px] leading-[16px] font-bold whitespace-nowrap ${ok ? "text-[#087a45] night:text-[#3ee08f]" : "text-[#b45309] night:text-[#ffc861]"}`}>
      <i className="size-[6px] rounded-full bg-current" />
      {ok ? "In Stock" : "Out of Stock"}
    </span>
  );
}

// products made in the demo admin have no product page, so their name is not a link
function Name({ p, className }: { p: Product; className: string }) {
  return p.href ? (
    <Link href={p.href} className={`${className} hover:text-[#01aef1]`}>
      {p.name}
    </Link>
  ) : (
    <span className={className}>{p.name}</span>
  );
}

function Picture({ p, size, className }: { p: Product; size: number; className: string }) {
  return <img src={p.image || "/image/no-image.svg"} width={size} height={size} alt={p.name} loading="lazy" className={`rounded-[10px] bg-white object-contain ${className}`} />;
}

function Advisor({ c }: { c: Category }) {
  return (
    <div className="col-span-full flex flex-wrap items-center justify-between gap-[18px] rounded-[16px] bg-[#04243a] bg-[radial-gradient(circle_at_85%_50%,#0b5a86,transparent_55%)] px-[24px] py-[22px] text-white night:border night:border-[#01aef155]">
      <div className="max-w-[520px]">
        <b className="block text-[19px] leading-[28px] font-bold">{c.advisor.title}</b>
        <span className="block text-[13px] leading-[21px] font-normal text-[#ffffffbf]">{c.advisor.text}</span>
      </div>
      <a href={whatsapp(`I need help choosing from ${c.name}.`)} target="_blank" rel="noopener noreferrer" className="flex h-[44px] items-center rounded-full bg-[#01aef1] px-[24px] text-[13px] font-bold uppercase hover:bg-white hover:text-[#04243a]">
        Ask Our Team
      </a>
    </div>
  );
}

export default function ProductList({ category: c, products }: { category: Category; products: Product[] }) {
  const quote = useQuote();
  const amounts = products.flatMap((p) => (p.price ? [p.price] : []));
  const top = Math.max(0, ...amounts);
  const [quick, setQuick] = useState(-1);
  const [picked, setPicked] = useState<Record<string, string[]>>({});
  const [stockOnly, setStockOnly] = useState(false);
  const [max, setMax] = useState<number | null>(null); // null: no price limit
  const [sort, setSort] = useState("low");
  const [view, setView] = useState<"grid" | "table">("grid");
  const [shown, setShown] = useState(STEP);
  const [filters, setFilters] = useState(false); // small screens

  const many = products.length >= FEW;
  // a quick pick or a filter is offered only when it has something to choose
  const picks = many ? c.quick.map((q) => ({ ...q, count: products.filter((p) => matches(p, q)).length })).filter((q) => q.label && q.count > 0) : [];
  const panels = many
    ? c.filters.filter((f) => f.on && (f.key === "price" ? amounts.length > 1 : f.key === "stock" ? products.some((p) => !p.inStock) : choices(products, f.key).length > 0))
    : [];
  const active = picks[quick];
  const using = new Set(panels.map((f) => f.key));

  const list = products
    .filter(
      (p) =>
        (!active || matches(p, active)) &&
        Object.entries(picked).every(([key, values]) => !using.has(key) || !values.length || values.includes(valueOf(p, key))) &&
        (!stockOnly || !using.has("stock") || p.inStock) &&
        (max === null || !using.has("price") || !p.price || p.price <= max),
    )
    .sort((a, b) => (sort === "name" ? a.name.localeCompare(b.name) : sort === "high" ? (b.price ?? 0) - (a.price ?? 0) : (a.price ?? Infinity) - (b.price ?? Infinity)));
  const visible = list.slice(0, shown);

  // every change of a filter starts the list from the beginning again
  const change = (f: () => void) => {
    f();
    setShown(STEP);
  };
  const reset = () =>
    change(() => {
      setQuick(-1);
      setPicked({});
      setStockOnly(false);
      setMax(null);
    });
  const flip = (key: string, v: string) =>
    change(() => {
      const have = picked[key] ?? [];
      setPicked({ ...picked, [key]: have.includes(v) ? have.filter((x) => x !== v) : [...have, v] });
    });

  const inList = (id: string) => quote.items.find((i) => i.id === id);
  const entry = (p: Product) => ({ id: p.id, name: p.name, image: p.image || "/image/no-image.svg", price: p.price ? money(p.price) : null });
  const toggle = (p: Product) => (inList(p.id) ? quote.remove(p.id) : quote.add(entry(p)));

  if (!products.length)
    return (
      <div className="mx-auto w-full max-w-[1180px] px-[15px] py-[40px] text-left">
        <Advisor c={{ ...c, advisor: { on: true, title: `Looking for ${c.name}?`, text: "No product is listed here yet. Tell us what you need and we will check the availability for you." } }} />
      </div>
    );

  return (
    <div className="mx-auto w-full max-w-[1180px] px-[15px] py-[26px] text-left text-[#04243a] night:text-white">
      {picks.length > 0 && (
        <div className="mb-[20px] flex gap-[8px] overflow-x-auto pb-[4px]">
          <button type="button" aria-pressed={!active} onClick={() => change(() => setQuick(-1))} className={chip(!active)}>
            All ({products.length})
          </button>
          {picks.map((q, i) => (
            <button key={q.label + i} type="button" aria-pressed={i === quick} onClick={() => change(() => setQuick(i))} className={chip(i === quick)}>
              {q.label} ({q.count})
            </button>
          ))}
        </div>
      )}

      <div className={`grid items-start gap-[20px] max-[900px]:grid-cols-1 ${panels.length ? "grid-cols-[240px_1fr]" : "grid-cols-1"}`}>
        {panels.length > 0 && (
          <aside className="flex flex-col gap-[14px]">
            <button type="button" aria-expanded={filters} onClick={() => setFilters(!filters)} className={`${field} hidden cursor-pointer font-bold max-[900px]:block`}>
              {filters ? "Hide filters ▴" : "Show filters ▾"}
            </button>
            <div className={`${panel} p-[18px] ${filters ? "" : "max-[900px]:hidden"}`}>
              <div className="mb-[6px] flex items-center justify-between">
                <b className="text-[15px] font-bold">Filter</b>
                <button type="button" onClick={reset} className="cursor-pointer text-[12px] font-bold text-[#0189bc] uppercase hover:underline night:text-[#4fd0ff]">
                  Clear
                </button>
              </div>
              {panels.map((f, i) => (
                <div key={f.key} className={`py-[12px] ${i ? line : ""}`}>
                  {f.key === "price" ? (
                    <label className="block text-[13px] leading-[20px] font-bold">
                      {f.label} up to <span className="text-[#0189bc] night:text-[#4fd0ff]">{money(max ?? top)}</span>
                      <input type="range" min={Math.min(...amounts)} max={top} step={10} value={max ?? top} onChange={(e) => change(() => setMax(Number(e.target.value)))} className="mt-[8px] block w-full cursor-pointer accent-[#01aef1]" />
                    </label>
                  ) : f.key === "stock" ? (
                    <label className="flex cursor-pointer items-center gap-[8px] text-[13px] font-bold">
                      <input type="checkbox" checked={stockOnly} onChange={() => change(() => setStockOnly(!stockOnly))} className="size-[14px] accent-[#01aef1]" />
                      {f.label}
                    </label>
                  ) : (
                    <fieldset>
                      <legend className="sr-only">{f.label}</legend>
                      <b className="block text-[13px] leading-[22px] font-bold">{f.label}</b>
                      <div className="d2-scroll max-h-[210px] overflow-y-auto">
                        {choices(products, f.key).map(([v, count]) => (
                          <label key={v} className="flex cursor-pointer items-center gap-[8px] py-[3px] pr-[8px] text-[13px] leading-[20px] font-normal">
                            <input type="checkbox" checked={(picked[f.key] ?? []).includes(v)} onChange={() => flip(f.key, v)} className="size-[14px] accent-[#01aef1]" />
                            <span className="flex-1">{v}</span>
                            <span className={muted}>{count}</span>
                          </label>
                        ))}
                      </div>
                    </fieldset>
                  )}
                </div>
              ))}
            </div>
            <div className={`${panel} p-[18px] max-[900px]:hidden`}>
              <b className="block text-[14px] leading-[22px] font-bold">Buying for a project?</b>
              <p className={`mt-[4px] text-[13px] leading-[20px] font-normal ${muted}`}>Add several models to the quote list and get one quotation.</p>
              <a href={`tel:${PHONE}`} className="mt-[10px] block text-[17px] font-extrabold text-[#0189bc] night:text-[#4fd0ff]">
                {PHONE}
              </a>
            </div>
          </aside>
        )}

        <div className="min-w-0">
          <div className={`${panel} mb-[16px] flex flex-wrap items-center justify-between gap-[10px] px-[16px] py-[10px]`}>
            <span className="text-[13px] font-bold" aria-live="polite">
              {list.length} of {products.length} products
            </span>
            <div className="flex flex-wrap items-center gap-[10px]">
              <select aria-label="Sort by" value={sort} onChange={(e) => setSort(e.target.value)} className={`${field} cursor-pointer`}>
                {SORTS.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.label}
                  </option>
                ))}
              </select>
              <div role="group" aria-label="View" className="flex gap-[4px] rounded-[10px] border border-[#c5dcec] p-[3px] night:border-[#ffffff26]">
                {(["grid", "table"] as const).map((v) => (
                  <button key={v} type="button" aria-pressed={view === v} onClick={() => setView(v)} className={`h-[32px] cursor-pointer rounded-[8px] px-[12px] text-[12px] font-bold ${view === v ? "bg-[#01aef1] text-white" : "hover:text-[#01aef1]"}`}>
                    {v === "grid" ? "▦ Grid" : "≣ Spec Table"}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {list.length === 0 && (
            <div className={`${panel} p-[30px] text-center`}>
              <p className="text-[14px]">No product matches these filters.</p>
              <button type="button" onClick={reset} className={`${addBtn(false)} mt-[12px] px-[22px]`}>
                Clear filters
              </button>
            </div>
          )}

          {view === "grid" ? (
            <div className={`grid gap-[14px] max-[1100px]:grid-cols-3 max-[600px]:grid-cols-2 max-[600px]:gap-[8px] ${panels.length ? "grid-cols-4" : "grid-cols-5"}`}>
              {visible.map((p, i) => {
                const on = !!inList(p.id);
                const specs = p.features.length ? p.features : Object.values(p.specs).filter(Boolean);
                return (
                  <div key={p.id} className="contents">
                    {i === 8 && c.advisor.on && <Advisor c={c} />}
                    <article className={`${panel} flex flex-col p-[10px] transition-all hover:-translate-y-[3px] hover:border-[#01aef1] hover:shadow-[0_16px_28px_-16px_rgba(1,174,241,0.7)] ${on ? "!border-[#01aef1]" : ""}`}>
                      <div className="relative">
                        <Picture p={p} size={250} className="block aspect-square w-full" />
                        {p.brand && <span className="absolute top-[6px] left-[6px] rounded-full bg-[#04243a] px-[9px] text-[10px] leading-[20px] font-bold text-white">{p.brand}</span>}
                        {p.href && <Link href={p.href} aria-label={p.name} className="absolute inset-0" />}
                      </div>
                      <div className="mt-[8px] flex items-center justify-between gap-[6px]">
                        <Stock ok={p.inStock} />
                        <span className={`truncate text-[11px] leading-[16px] ${muted}`}>{p.model}</span>
                      </div>
                      <Name p={p} className="mt-[4px] line-clamp-2 h-[38px] text-[13px] leading-[19px] font-bold" />
                      <ul className={`mt-[6px] h-[36px] overflow-hidden text-[11px] leading-[18px] font-normal ${muted}`}>
                        {specs.slice(0, 2).map((s) => (
                          <li key={s} className="truncate">
                            • {s}
                          </li>
                        ))}
                      </ul>
                      <div className="mt-[8px] mb-[8px] flex flex-wrap items-baseline gap-[7px]">
                        <b className="text-[17px] leading-[24px] font-extrabold text-[#0189bc] night:text-[#4fd0ff]">{price(p)}</b>
                        {p.price && p.oldPrice ? <s className={`text-[11px] ${muted}`}>{money(p.oldPrice)}</s> : null}
                      </div>
                      <button type="button" aria-pressed={on} onClick={() => toggle(p)} className={addBtn(on)}>
                        {on ? "✓ In Quote List" : "Add to Quote"}
                      </button>
                    </article>
                  </div>
                );
              })}
            </div>
          ) : (
            list.length > 0 && (
              <div className={`${panel} overflow-hidden`}>
                <div className="grid grid-cols-[36px_minmax(0,1.5fr)_minmax(0,1.6fr)_110px_80px] gap-[12px] bg-[#04243a] px-[14px] py-[10px] text-[11px] font-bold tracking-[0.08em] text-white uppercase max-[760px]:hidden">
                  <span />
                  <span>Product</span>
                  <span>Key specifications</span>
                  <span className="text-right">Price</span>
                  <span className="text-center">Qty</span>
                </div>
                <ul>
                  {visible.map((p) => {
                    const row = inList(p.id);
                    // the specifications of the category first, then the free text features
                    const own = c.filters.filter((f) => !BUILT_IN.includes(f.key) && p.specs[f.key]).map((f) => `${f.label}: ${p.specs[f.key]}`);
                    return (
                      <li key={p.id} className={`grid grid-cols-[36px_minmax(0,1.5fr)_minmax(0,1.6fr)_110px_80px] items-center gap-[12px] border-t border-[#e2eef7] px-[14px] py-[12px] night:border-[#ffffff14] max-[760px]:grid-cols-[28px_minmax(0,1fr)_auto] max-[760px]:gap-[8px] max-[760px]:px-[10px] ${row ? "bg-[#e5f6fe] night:bg-[#01aef11f]" : ""}`}>
                        <input type="checkbox" aria-label={`Add ${p.name} to the quote list`} checked={!!row} onChange={() => toggle(p)} className="size-[18px] cursor-pointer accent-[#01aef1]" />
                        <div className="flex min-w-0 items-center gap-[10px] max-[760px]:col-span-2">
                          <Picture p={p} size={56} className="size-[56px] flex-none" />
                          <div className="min-w-0">
                            <Name p={p} className="line-clamp-2 text-[13px] leading-[18px] font-bold" />
                            <span className={`block truncate text-[11px] leading-[18px] ${muted}`}>
                              {p.brand} {p.model && `· ${p.model}`}
                            </span>
                            <Stock ok={p.inStock} />
                          </div>
                        </div>
                        <div className={`min-w-0 max-[760px]:col-start-2 max-[760px]:col-end-4 ${muted}`}>
                          {own.length > 0 && (
                            <ul className="mb-[4px] flex flex-wrap gap-[4px]">
                              {own.map((s) => (
                                <li key={s} className="rounded-[6px] bg-[#eaf5fc] px-[7px] text-[11px] leading-[19px] font-bold text-[#04243a] night:bg-[#ffffff14] night:text-white">
                                  {s}
                                </li>
                              ))}
                            </ul>
                          )}
                          <ul className="text-[12px] leading-[18px] font-normal">
                            {p.features.slice(0, 2).map((s) => (
                              <li key={s} className="truncate">
                                • {s}
                              </li>
                            ))}
                          </ul>
                        </div>
                        <b className="text-right text-[15px] font-extrabold text-[#0189bc] night:text-[#4fd0ff] max-[760px]:col-start-2 max-[760px]:text-left">{p.price ? money(p.price) : "Call"}</b>
                        <input
                          type="number"
                          min={1}
                          aria-label={`Quantity of ${p.name}`}
                          value={row?.qty ?? ""}
                          placeholder="0"
                          onChange={(e) => {
                            const qty = Math.floor(Number(e.target.value));
                            if (qty < 1) return quote.remove(p.id);
                            if (!row) quote.add(entry(p));
                            quote.setQty(p.id, qty);
                          }}
                          className={`${field} w-full text-center max-[760px]:w-[70px]`}
                        />
                      </li>
                    );
                  })}
                </ul>
              </div>
            )
          )}

          {c.advisor.on && list.length > 0 && (view === "table" || visible.length <= 8) && (
            <div className="mt-[14px]">
              <Advisor c={c} />
            </div>
          )}

          {list.length > shown && (
            <div className="mt-[20px] text-center">
              <button type="button" onClick={() => setShown(shown + STEP)} className="h-[44px] cursor-pointer rounded-full border border-[#01aef1] px-[30px] text-[13px] font-bold text-[#0189bc] uppercase hover:bg-[#01aef1] hover:text-white night:text-[#4fd0ff]">
                Show more ({list.length - shown} left)
              </button>
            </div>
          )}
        </div>
      </div>

      {/* floating bar: appears as soon as something is in the quote list */}
      {quote.items.length > 0 && (
        <div className="d2-quotebar fixed bottom-[14px] left-1/2 z-[9000] flex w-[min(620px,calc(100vw-24px))] -translate-x-1/2 items-center justify-between gap-[12px] rounded-full border border-[#01aef1] bg-[#04243a] py-[8px] pr-[8px] pl-[22px] text-white shadow-[0_20px_40px_-14px_rgba(0,0,0,0.6)]">
          <span className="min-w-0 truncate text-[14px] leading-[20px] font-bold">
            {quote.items.length} {quote.items.length === 1 ? "product" : "products"} selected
            <span className="font-normal text-[#ffffffa6] max-[480px]:hidden"> · {quote.items.reduce((n, i) => n + i.qty, 0)} pcs</span>
          </span>
          <button type="button" onClick={quote.open} className="h-[42px] flex-none cursor-pointer rounded-full bg-[#01aef1] px-[22px] text-[12px] font-bold uppercase hover:bg-white hover:text-[#04243a]">
            Request Quotation
          </button>
        </div>
      )}
    </div>
  );
}
