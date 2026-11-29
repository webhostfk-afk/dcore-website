"use client";
/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { PHONE, SOLUTIONS, whatsapp } from "@/components/demo/demo-data";
import { QuoteButton, useQuote } from "@/components/demo/Quote";
import { inStock, saving, taka, type ErpProduct } from "@/lib/product-demo/types";
import { More, type Related } from "./ProductView";

// Product page 2: the product as a company datasheet ("dossier"). No tabs: numbered chapters with an index on the left.
// Everything is read from the ERP product; a chapter without content is left out.

const wrap = "mx-auto w-full max-w-[1180px] px-[15px]";
const card = "rounded-[14px] border border-[#d3e5f2] bg-white night:border-[#ffffff1f] night:bg-[#0b2e48]";
const muted = "text-[#4a6278] night:text-[#ffffffa6]";
const accent = "text-[#0189bc] night:text-[#4fd0ff]";
const sizeOf = (n: number) => (n > 1048576 ? `${(n / 1048576).toFixed(1)} MB` : `${Math.max(1, Math.round(n / 1024))} KB`);

function Icon({ d, size = 20 }: { d: string; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="flex-none">
      <path d={d} />
    </svg>
  );
}
const I = {
  doc: "M7 3h7l5 5v13H7zM14 3v5h5M10 13h6M10 17h6",
  down: "M12 4v11M7 11l5 5 5-5M5 20h14",
  print: "M7 9V3h10v6M7 17H4v-7h16v7h-3M7 14h10v7H7z",
  search: "M11 4a7 7 0 100 14 7 7 0 000-14zM20 20l-4-4",
  truck: "M3 6h11v10H3zM14 10h4l3 3v3h-7M7 19a2 2 0 100-4 2 2 0 000 4zM17 19a2 2 0 100-4 2 2 0 000 4z",
  tool: "M14.7 6.3a4 4 0 00-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 005.4-5.4l-2.6 2.6-2.4-.6-.6-2.4z",
  shield: "M12 3l8 3v6c0 5-4 8-8 9-4-1-8-4-8-9V6zM8.5 12l2.5 2.5 4.5-5",
  stack: "M12 3l9 5-9 5-9-5zM3 13l9 5 9-5M3 17l9 5 9-5",
  chat: "M12 21a9 9 0 10-8-4.9L3 21l4.9-1A9 9 0 0012 21zM8 10h8M8 14h5",
};

// the figures shown big in the hero: specification rows that start with a number (24 ports, 195W, 56 Gbps ...)
function figures(p: ErpProduct) {
  const likes = /port|poe|capacity|speed|memory|power|throughput|rate|storage|battery|bandwidth|ram|core/i;
  const rows = p.specs.flatMap((g) => g.rows).filter((r) => /^\d/.test(r.value) && !/^(layer|routing|mounting)/i.test(r.name));
  const best = [...rows.filter((r) => likes.test(r.name)), ...rows.filter((r) => !likes.test(r.name))].slice(0, 4);
  return best.map((r) => {
    const num = /^(\d[\d.,]*)/.exec(r.value)![1];
    const unit = /^\s*([A-Za-z]+)/.exec(r.value.slice(num.length))?.[1] ?? "";
    return { big: unit ? `${num} ${unit}` : num, label: r.name };
  });
}

function Hero({ p }: { p: ErpProduct }) {
  const [i, setI] = useState(0);
  const pics = p.gallery.length ? p.gallery : ["/image/no-image.svg"];
  const facts = figures(p);
  const corner = "absolute size-[18px] border-[#4fd0ff]";
  return (
    <section className="bg-[#04243a] bg-[radial-gradient(circle_at_80%_30%,#0b5a86,transparent_52%),linear-gradient(#ffffff0a_1px,transparent_1px),linear-gradient(90deg,#ffffff0a_1px,transparent_1px)] bg-[size:100%_100%,38px_38px,38px_38px] text-left text-white">
      <div className={`${wrap} pt-[12px] text-[12px] leading-[20px] text-[#ffffff99]`}>
        <Link href="/home-demo-2" className="hover:text-[#4fd0ff]">
          Home
        </Link>
        {p.parent_category && (
          <>
            <span className="px-[8px]">›</span>
            <Link href={p.parent_category_href} className="hover:text-[#4fd0ff]">
              {p.parent_category}
            </Link>
          </>
        )}
        {p.category && (
          <>
            <span className="px-[8px]">›</span>
            <Link href={`/category-demo${p.category_href}`} className="hover:text-[#4fd0ff]">
              {p.category}
            </Link>
          </>
        )}
      </div>
      <div className={`${wrap} grid grid-cols-[1.15fr_1fr] items-center gap-[34px] pt-[18px] pb-[34px] max-[900px]:grid-cols-1`}>
        <div className="min-w-0">
          <span className="inline-flex items-center gap-[10px] text-[12px] leading-[20px] font-bold tracking-[0.16em] text-[#4fd0ff] uppercase">
            <i className="h-[2px] w-[30px] bg-[#01aef1]" />
            Product datasheet · {p.sku}
          </span>
          <h1 className="mt-[10px] text-[34px] leading-[42px] font-extrabold max-[560px]:text-[24px] max-[560px]:leading-[32px]">{p.name}</h1>
          <p className="mt-[8px] flex flex-wrap gap-x-[18px] text-[13px] leading-[22px] text-[#ffffffbf]">
            {p.brand && <span>Brand: <b className="text-white">{p.brand}</b></span>}
            {p.model && <span>Model: <b className="text-white">{p.model}</b></span>}
            {p.origin && <span>Origin: <b className="text-white">{p.origin}</b></span>}
          </p>
          {facts.length > 0 && (
            <ul className="mt-[20px] grid grid-cols-4 gap-[10px] max-[640px]:grid-cols-2">
              {facts.map((f) => (
                <li key={f.label} className="rounded-[12px] border border-[#ffffff26] bg-[#ffffff0d] px-[12px] py-[10px]">
                  <b className="block text-[22px] leading-[28px] font-extrabold break-words text-[#4fd0ff]">{f.big}</b>
                  <span className="block text-[10px] leading-[14px] font-bold tracking-[0.06em] text-[#ffffffb3] uppercase">{f.label}</span>
                </li>
              ))}
            </ul>
          )}
          <div className="mt-[20px] flex flex-wrap gap-[10px]">
            <a href="#ch-specs" className="flex h-[44px] items-center rounded-full bg-[#01aef1] px-[24px] text-[12px] font-bold uppercase hover:bg-white hover:text-[#04243a]">
              Technical specifications
            </a>
            <button type="button" onClick={() => window.print()} className="flex h-[44px] cursor-pointer items-center gap-[8px] rounded-full border border-[#ffffff80] px-[22px] text-[12px] font-bold uppercase hover:bg-white hover:text-[#04243a]">
              <Icon d={I.print} size={16} />
              Print datasheet
            </button>
          </div>
        </div>
        <div className="min-w-0">
          <div className="relative mx-auto aspect-[5/4] w-full max-w-[470px] rounded-[10px] bg-white p-[16px] shadow-[0_30px_60px_-24px_#000000]">
            <i className={`${corner} top-[-6px] left-[-6px] border-t-2 border-l-2`} />
            <i className={`${corner} top-[-6px] right-[-6px] border-t-2 border-r-2`} />
            <i className={`${corner} bottom-[-6px] left-[-6px] border-b-2 border-l-2`} />
            <i className={`${corner} right-[-6px] bottom-[-6px] border-r-2 border-b-2`} />
            <img src={pics[i]} alt={p.name} width={476} height={476} className="size-full object-contain" />
            {saving(p) > 0 && <span className="absolute top-[10px] left-[10px] rounded-full bg-[#01aef1] px-[11px] text-[11px] leading-[24px] font-extrabold text-white">-{saving(p)}%</span>}
          </div>
          {pics.length > 1 && (
            <ul className="mt-[12px] flex justify-center gap-[8px]">
              {pics.map((src, k) => (
                <li key={src}>
                  <button type="button" aria-label={`View ${k + 1}`} aria-current={k === i} onClick={() => setI(k)} className={`size-[54px] cursor-pointer rounded-[8px] border-2 bg-white p-[3px] ${k === i ? "border-[#01aef1]" : "border-transparent opacity-80 hover:opacity-100"}`}>
                    <img src={src} alt="" width={54} height={54} loading="lazy" className="size-full object-contain" />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </section>
  );
}

// The ordering strip: like the line of a quotation, price · availability · warranty · quantity. It stays under the header.
function OrderStrip({ p }: { p: ErpProduct }) {
  const quote = useQuote();
  const [qty, setQty] = useState(1);
  const have = quote.items.find((x) => x.id === p.id);
  const ok = inStock(p);
  const entry = { id: p.id, name: p.name, image: p.gallery[0] ?? "/image/no-image.svg", price: p.price ? taka(p.price) : null };
  const add = () => {
    if (!have) quote.add(entry);
    quote.setQty(p.id, qty);
    quote.open();
  };
  const cell = "px-[18px] max-[900px]:px-0";
  const label = "block text-[10px] leading-[14px] font-bold tracking-[0.12em] uppercase";
  return (
    <div className="sticky top-[96px] z-[30] border-b border-[#d3e5f2] bg-white/95 text-left shadow-[0_10px_24px_-20px_rgba(0,39,65,0.6)] backdrop-blur night:border-[#ffffff1f] night:bg-[#082438]/95 max-[1023px]:top-[72px]">
      <div className={`${wrap} flex flex-wrap items-center gap-y-[8px] py-[10px] max-[900px]:gap-x-[18px]`}>
        <div className={`${cell} !pl-0 min-[901px]:border-r min-[901px]:border-[#d3e5f2] night:min-[901px]:border-[#ffffff1f]`}>
          <span className={`${label} ${muted}`}>Unit price</span>
          <div className="flex items-baseline gap-[8px]">
            <b className={`text-[24px] leading-[30px] font-extrabold ${accent}`}>{p.price ? taka(p.price) : "Call for Price"}</b>
            {p.price > 0 && p.compare_at_price ? <s className={`text-[12px] ${muted}`}>{taka(p.compare_at_price)}</s> : null}
          </div>
        </div>
        <div className={`${cell} min-[901px]:border-r min-[901px]:border-[#d3e5f2] night:min-[901px]:border-[#ffffff1f]`}>
          <span className={`${label} ${muted}`}>Availability</span>
          <b className={`flex items-center gap-[6px] text-[14px] leading-[24px] ${ok ? "text-[#087a45] night:text-[#3ee08f]" : "text-[#b45309] night:text-[#ffc861]"}`}>
            <i className="size-[7px] rounded-full bg-current" />
            {ok ? "In stock" : "Out of stock"}
          </b>
        </div>
        {p.warranty && (
          <div className={`${cell} min-[901px]:border-r min-[901px]:border-[#d3e5f2] night:min-[901px]:border-[#ffffff1f] max-[640px]:hidden`}>
            <span className={`${label} ${muted}`}>Warranty</span>
            <b className="text-[14px] leading-[24px]">{p.warranty}</b>
          </div>
        )}
        <div className="ml-auto flex flex-wrap items-center gap-[8px] max-[900px]:ml-0 max-[900px]:w-full">
          <div className="flex h-[42px] items-center rounded-full border border-[#c5dcec] night:border-[#ffffff26]" role="group" aria-label="Quantity">
            <button type="button" aria-label="Less" onClick={() => setQty(Math.max(1, qty - 1))} className="size-[38px] cursor-pointer text-[18px] hover:text-[#01aef1]">
              −
            </button>
            <input aria-label="Quantity" type="number" min={1} value={qty} onChange={(e) => setQty(Math.max(1, Math.floor(Number(e.target.value)) || 1))} className="h-full w-[46px] bg-transparent text-center text-[14px] font-bold outline-none" />
            <button type="button" aria-label="More" onClick={() => setQty(qty + 1)} className="size-[38px] cursor-pointer text-[18px] hover:text-[#01aef1]">
              +
            </button>
          </div>
          <button type="button" onClick={add} className="h-[42px] flex-1 cursor-pointer rounded-full bg-[#01aef1] px-[24px] text-[12px] font-bold whitespace-nowrap text-white uppercase hover:bg-[#0189bc] min-[901px]:flex-none">
            {have ? "Update quote" : "Add to quote"}
          </button>
          <a href={whatsapp(`I want to know about: ${p.name} (${p.sku})`)} target="_blank" rel="noopener noreferrer" className="flex h-[42px] items-center rounded-full border border-[#1da851] px-[18px] text-[12px] font-bold text-[#168a41] uppercase hover:bg-[#1da851] hover:text-white night:text-[#4ade80] max-[480px]:hidden">
            WhatsApp
          </a>
        </div>
      </div>
    </div>
  );
}

// the chapter title: a big number and a rule
function Chapter({ id, no, title, note, children }: { id: string; no: string; title: string; note?: string; children: React.ReactNode }) {
  return (
    <section id={id} className="scroll-mt-[190px]">
      <header className="mb-[16px] flex items-end gap-[14px] border-b border-[#d3e5f2] pb-[10px] night:border-[#ffffff1f]">
        <span className="text-[38px] leading-[36px] font-extrabold text-[#01aef1]/35">{no}</span>
        <div>
          <h2 className="text-[22px] leading-[28px] font-extrabold">{title}</h2>
          {note && <span className={`text-[12px] leading-[18px] ${muted}`}>{note}</span>}
        </div>
      </header>
      {children}
    </section>
  );
}

// "Where it fits": the product in the middle of a small network, built from the solutions of the product
function Fit({ p }: { p: ErpProduct }) {
  const nodes = SOLUTIONS.filter((s) => p.solutions.includes(s.title));
  const ends: { t: string; d: string; href?: string }[] = [{ t: "Internet / Core", d: "M3 12a9 9 0 0118 0M3 12a9 9 0 0018 0M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18" }, ...nodes.map((n) => ({ t: n.title, d: n.icon, href: n.href }))];
  return (
    <div className={`${card} overflow-hidden`}>
      <div className="flex flex-wrap items-center justify-center gap-[12px] bg-[linear-gradient(#01aef10f_1px,transparent_1px),linear-gradient(90deg,#01aef10f_1px,transparent_1px)] bg-[size:28px_28px] px-[18px] py-[26px]">
        {ends.slice(0, 1).map((e) => (
          <div key={e.t} className="flex w-[130px] flex-col items-center gap-[6px] text-center">
            <span className="flex size-[54px] items-center justify-center rounded-full border-2 border-[#01aef1] bg-white text-[#0189bc] night:bg-[#0b2e48] night:text-[#4fd0ff]">
              <Icon d={e.d} size={26} />
            </span>
            <b className="text-[12px] leading-[16px]">{e.t}</b>
          </div>
        ))}
        <span aria-hidden="true" className="h-[2px] w-[54px] bg-[repeating-linear-gradient(90deg,#01aef1_0_6px,transparent_6px_11px)] max-[640px]:hidden" />
        <div className="flex w-[190px] flex-col items-center gap-[6px] text-center">
          <span className="flex size-[96px] items-center justify-center rounded-[18px] border-2 border-[#01aef1] bg-white p-[8px] shadow-[0_0_0_8px_#01aef11f] night:shadow-[0_0_0_8px_#01aef133]">
            <img src={p.gallery[0] ?? "/image/no-image.svg"} alt="" className="max-h-full max-w-full object-contain" />
          </span>
          <b className="line-clamp-2 text-[12px] leading-[16px]">{p.model || p.name}</b>
        </div>
        <span aria-hidden="true" className="h-[2px] w-[54px] bg-[repeating-linear-gradient(90deg,#01aef1_0_6px,transparent_6px_11px)] max-[640px]:hidden" />
        <ul className="flex flex-col gap-[8px]">
          {ends.slice(1).map((e) => (
            <li key={e.t}>
              <Link href={e.href!} className="flex items-center gap-[10px] rounded-[12px] border border-[#c5dcec] bg-white px-[12px] py-[8px] text-[12px] font-bold hover:border-[#01aef1] night:border-[#ffffff26] night:bg-[#0b2e48]">
                <span className={accent}>
                  <Icon d={e.d} size={20} />
                </span>
                {e.t}
              </Link>
            </li>
          ))}
        </ul>
      </div>
      <p className={`border-t border-[#e2eef7] px-[18px] py-[10px] text-[12px] leading-[18px] night:border-[#ffffff14] ${muted}`}>The solutions this product is used in. Open one to see the other equipment that goes with it.</p>
    </div>
  );
}

function Specs({ p }: { p: ErpProduct }) {
  const [q, setQ] = useState("");
  const groups = useMemo(() => {
    const t = q.trim().toLowerCase();
    return p.specs.map((g) => ({ ...g, rows: g.rows.filter((r) => !t || `${r.name} ${r.value}`.toLowerCase().includes(t)) })).filter((g) => g.rows.length);
  }, [p.specs, q]);
  return (
    <>
      <label className="mb-[14px] flex h-[44px] items-center gap-[10px] rounded-full border border-[#c5dcec] bg-white px-[16px] focus-within:border-[#01aef1] night:border-[#ffffff26] night:bg-[#0b2e48] print:hidden">
        <Icon d={I.search} size={18} />
        <input aria-label="Find a specification" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Find a specification, e.g. PoE, SFP, power" className="min-w-0 flex-1 bg-transparent text-[14px] outline-none placeholder:opacity-60" />
        {q && (
          <button type="button" aria-label="Clear" onClick={() => setQ("")} className="cursor-pointer text-[18px]">
            ×
          </button>
        )}
      </label>
      <div className="grid grid-cols-2 items-start gap-[14px] max-[760px]:grid-cols-1">
        {groups.map((g) => (
          <div key={g.name} className={`${card} overflow-hidden`}>
            <h3 className="flex items-center gap-[8px] border-b border-[#d3e5f2] bg-[#eef8fe] px-[16px] py-[9px] text-[12px] leading-[20px] font-extrabold tracking-[0.1em] uppercase night:border-[#ffffff1f] night:bg-[#ffffff0f]">
              <i className="size-[8px] rounded-full bg-[#01aef1]" />
              {g.name}
            </h3>
            <dl>
              {g.rows.map((r, k) => (
                <div key={r.name + k} className="border-t border-[#e2eef7] px-[16px] py-[9px] first:border-0 night:border-[#ffffff14]">
                  <dt className={`text-[11px] leading-[16px] font-bold tracking-[0.06em] uppercase ${muted}`}>{r.name}</dt>
                  <dd className="text-[14px] leading-[22px] font-bold">{r.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        ))}
      </div>
      {groups.length === 0 && <p className={`${card} p-[22px] text-center text-[14px]`}>No specification matches “{q}”.</p>}
    </>
  );
}

const NAV = (p: ErpProduct) =>
  [
    p.description.trim() && { id: "ch-overview", title: "Overview" },
    p.specs.length > 0 && { id: "ch-specs", title: "Specifications" },
    p.solutions.length > 0 && { id: "ch-fit", title: "Where it fits" },
    { id: "ch-docs", title: "Resources" },
    { id: "ch-order", title: "Ordering & support" },
    { id: "ch-qa", title: "Engineer Q&A" },
  ].filter(Boolean) as { id: string; title: string }[];

export default function DossierView({ p, related }: { p: ErpProduct; related: Related[] }) {
  const nav = NAV(p);
  const [on, setOn] = useState(nav[0].id);
  useEffect(() => {
    const els = nav.map((n) => document.getElementById(n.id)).filter(Boolean) as HTMLElement[];
    const seen = new IntersectionObserver((rows) => rows.forEach((r) => r.isIntersecting && setOn(r.target.id)), { rootMargin: "-200px 0px -60% 0px" });
    els.forEach((e) => seen.observe(e));
    return () => seen.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [nav.map((n) => n.id).join()]);
  const no = (id: string) => String(nav.findIndex((n) => n.id === id) + 1).padStart(2, "0");

  return (
    <div className="text-left text-[#04243a] night:text-white">
      <Hero p={p} />
      <OrderStrip p={p} />

      <div className={`${wrap} grid grid-cols-[190px_1fr] items-start gap-[34px] py-[30px] max-[900px]:grid-cols-1 max-[900px]:gap-[16px]`}>
        {/* the index: a vertical line with a dot for every chapter; chips on small screens */}
        <nav aria-label="Chapters" className="sticky top-[190px] max-[900px]:top-[150px] max-[900px]:z-[20] max-[900px]:-mx-[15px] max-[900px]:border-b max-[900px]:border-[#d3e5f2] max-[900px]:bg-[#f0fafe] max-[900px]:px-[15px] max-[900px]:py-[8px] night:max-[900px]:border-[#ffffff1f] night:max-[900px]:bg-[#061c2e] print:hidden">
          <p className={`mb-[8px] text-[10px] leading-[14px] font-bold tracking-[0.14em] uppercase max-[900px]:hidden ${muted}`}>Contents</p>
          <ol className="flex flex-col border-l-2 border-[#d3e5f2] night:border-[#ffffff26] max-[900px]:flex-row max-[900px]:gap-[6px] max-[900px]:overflow-x-auto max-[900px]:border-0">
            {nav.map((n) => (
              <li key={n.id} className="max-[900px]:flex-none">
                <a href={`#${n.id}`} aria-current={on === n.id} className={`-ml-[2px] flex items-center gap-[8px] border-l-2 py-[7px] pr-[6px] pl-[12px] text-[13px] leading-[20px] font-bold max-[900px]:ml-0 max-[900px]:rounded-full max-[900px]:border max-[900px]:px-[14px] max-[900px]:whitespace-nowrap ${on === n.id ? "border-[#01aef1] text-[#0189bc] max-[900px]:bg-[#01aef1] max-[900px]:text-white night:text-[#4fd0ff]" : "border-transparent hover:text-[#01aef1] max-[900px]:border-[#c5dcec] night:max-[900px]:border-[#ffffff26]"}`}>
                  <span className="text-[11px] opacity-60">{no(n.id)}</span>
                  {n.title}
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <div className="flex min-w-0 flex-col gap-[40px]">
          {p.description.trim() && (
            <Chapter id="ch-overview" no={no("ch-overview")} title="Overview" note="What the product is and who it is for">
              {p.short_description && <p className="mb-[14px] border-l-4 border-[#01aef1] pl-[16px] text-[17px] leading-[28px] font-bold">{p.short_description.split(". ")[0]}.</p>}
              <div className={`pdemo-text ${card} p-[22px]`} dangerouslySetInnerHTML={{ __html: p.description }} />
            </Chapter>
          )}
          {p.specs.length > 0 && (
            <Chapter id="ch-specs" no={no("ch-specs")} title="Technical specifications" note={`${p.specs.reduce((n, g) => n + g.rows.length, 0)} parameters in ${p.specs.length} groups`}>
              <Specs p={p} />
            </Chapter>
          )}
          {p.solutions.length > 0 && (
            <Chapter id="ch-fit" no={no("ch-fit")} title="Where it fits" note="Sample: the solutions are guessed from the category">
              <Fit p={p} />
            </Chapter>
          )}
          <Chapter id="ch-docs" no={no("ch-docs")} title="Resources" note="Datasheets, manuals and certificates">
            {p.digital_files.length > 0 ? (
              <ul className="grid grid-cols-2 gap-[12px] max-[560px]:grid-cols-1">
                {p.digital_files.map((f) => (
                  <li key={f.file_name}>
                    <a href={f.url} download className={`${card} flex items-center gap-[12px] p-[14px] hover:!border-[#01aef1]`}>
                      <span className="flex size-[44px] flex-none items-center justify-center rounded-[10px] bg-[#e5f6fe] text-[#0189bc] night:bg-[#01aef126] night:text-[#4fd0ff]">
                        <Icon d={I.doc} size={22} />
                      </span>
                      <span className="min-w-0 flex-1">
                        <b className="block truncate text-[14px] leading-[22px]">{f.file_name}</b>
                        <span className={`text-[12px] ${muted}`}>{sizeOf(f.file_size)}</span>
                      </span>
                      <Icon d={I.down} />
                    </a>
                  </li>
                ))}
              </ul>
            ) : (
              <div className={`${card} flex flex-wrap items-center justify-between gap-[14px] p-[20px]`}>
                <div className="flex items-center gap-[14px]">
                  <span className="flex size-[48px] flex-none items-center justify-center rounded-[12px] bg-[#e5f6fe] text-[#0189bc] night:bg-[#01aef126] night:text-[#4fd0ff]">
                    <Icon d={I.doc} size={24} />
                  </span>
                  <div>
                    <b className="block text-[15px] leading-[22px]">Need the official datasheet or manual?</b>
                    <span className={`text-[13px] ${muted}`}>No file is attached yet. Ask us and we will send it.</span>
                  </div>
                </div>
                <a href={whatsapp(`Please send the datasheet of ${p.name} (${p.sku}).`)} target="_blank" rel="noopener noreferrer" className="flex h-[42px] items-center rounded-full bg-[#01aef1] px-[22px] text-[12px] font-bold text-white uppercase hover:bg-[#0189bc]">
                  Request datasheet
                </a>
              </div>
            )}
            {p.video_urls.map((u) => (
              <iframe key={u} src={u} title="Product video" loading="lazy" allowFullScreen className="mt-[14px] aspect-video w-full rounded-[14px] border-0" />
            ))}
          </Chapter>
          <Chapter id="ch-order" no={no("ch-order")} title="Ordering & support" note="Sample text: to be confirmed by the company">
            <div className="grid grid-cols-3 gap-[14px] max-[760px]:grid-cols-1">
              {[
                { icon: I.stack, t: "Project & bulk orders", x: p.bulk_note },
                { icon: I.truck, t: "Delivery", x: "Delivery in Dhaka and across the country. Installation can be arranged for projects." },
                { icon: I.tool, t: "After-sales support", x: p.warranty ? `Warranty: ${p.warranty}. Our engineers help with set-up and troubleshooting.` : "Warranty from the manufacturer or supplier. Our engineers help with set-up and troubleshooting." },
              ]
                .filter((c) => c.x)
                .map((c) => (
                  <div key={c.t} className={`${card} p-[18px]`}>
                    <span className="flex size-[42px] items-center justify-center rounded-[12px] bg-[#e5f6fe] text-[#0189bc] night:bg-[#01aef126] night:text-[#4fd0ff]">
                      <Icon d={c.icon} size={22} />
                    </span>
                    <b className="mt-[10px] block text-[15px] leading-[22px]">{c.t}</b>
                    <p className={`mt-[4px] text-[13px] leading-[21px] font-normal ${muted}`}>{c.x}</p>
                  </div>
                ))}
            </div>
            <div className="mt-[14px] flex flex-wrap items-center justify-between gap-[14px] rounded-[14px] bg-[#04243a] bg-[radial-gradient(circle_at_90%_50%,#0b5a86,transparent_60%)] p-[20px] text-white night:border night:border-[#01aef155]">
              <div>
                <b className="block text-[17px] leading-[26px]">Need a formal quotation for this model?</b>
                <span className="text-[13px] text-[#ffffffbf]">Add the quantity above, or call {PHONE}.</span>
              </div>
              <QuoteButton className="h-[44px] rounded-full bg-[#01aef1] px-[26px] text-[12px] font-bold uppercase hover:bg-white hover:text-[#04243a]">Request quotation</QuoteButton>
            </div>
          </Chapter>
          <Chapter id="ch-qa" no={no("ch-qa")} title="Engineer Q&A" note="Questions about compatibility, quantity and installation">
            {p.qa.map((q) => (
              <details key={q.question} className={`${card} group mb-[10px] px-[18px] py-[12px]`}>
                <summary className="flex cursor-pointer list-none items-center justify-between gap-[12px] text-[14px] leading-[22px] font-bold">
                  {q.question}
                  <span className="text-[20px] text-[#01aef1] transition-transform group-open:rotate-45">+</span>
                </summary>
                <p className={`mt-[8px] text-[13px] leading-[22px] font-normal ${muted}`}>{q.answer}</p>
              </details>
            ))}
            <div className={`${card} flex flex-wrap items-center justify-between gap-[14px] p-[18px]`}>
              <div className="flex items-center gap-[12px]">
                <span className={accent}>
                  <Icon d={I.chat} size={24} />
                </span>
                <div>
                  <b className="block text-[15px] leading-[22px]">Ask our engineers about this product</b>
                  <span className={`text-[13px] ${muted}`}>We usually reply within working hours.</span>
                </div>
              </div>
              <a href={whatsapp(`Question about ${p.name} (${p.sku}): `)} target="_blank" rel="noopener noreferrer" className="flex h-[42px] items-center rounded-full border border-[#01aef1] px-[22px] text-[12px] font-bold uppercase hover:bg-[#01aef1] hover:text-white">
                Ask a question
              </a>
            </div>
          </Chapter>
        </div>
      </div>

      <More p={p} list={related} base="/product-demo-2" />
    </div>
  );
}
