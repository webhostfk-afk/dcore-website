"use client";
/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { PHONE, SOLUTIONS, whatsapp } from "@/components/demo/demo-data";
import { QuoteButton, useQuote } from "@/components/demo/Quote";
import { inStock, saving, taka, type ErpProduct } from "@/lib/product-demo/types";

export type Related = { id: string; name: string; href: string; image: string; price: number; compare_at_price: number | null; brand: string };

const wrap = "mx-auto w-full max-w-[1180px] px-[15px]";
const panel = "rounded-[14px] border border-[#d3e5f2] bg-white night:border-[#ffffff1f] night:bg-[#0b2e48]";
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
  shield: "M12 3l8 3v6c0 5-4 8-8 9-4-1-8-4-8-9V6zM8.5 12l2.5 2.5 4.5-5",
  award: "M12 15a6 6 0 100-12 6 6 0 000 12zM8.5 14L7 21l5-3 5 3-1.5-7",
  truck: "M3 6h11v10H3zM14 10h4l3 3v3h-7M7 19a2 2 0 100-4 2 2 0 000 4zM17 19a2 2 0 100-4 2 2 0 000 4z",
  doc: "M7 3h7l5 5v13H7zM14 3v5h5M10 13h6M10 17h6",
  down: "M12 4v11M7 11l5 5 5-5M5 20h14",
  mail: "M3 6h18v12H3zM3 7l9 7 9-7",
};

function Gallery({ p }: { p: ErpProduct }) {
  const [i, setI] = useState(0);
  const [zoom, setZoom] = useState<{ x: number; y: number } | null>(null);
  const pics = p.gallery.length ? p.gallery : ["/image/no-image.svg"];
  return (
    <div>
      <div
        className="relative aspect-square w-full cursor-zoom-in overflow-hidden rounded-[16px] border border-[#d3e5f2] bg-white night:border-[#ffffff1f]"
        onMouseMove={(e) => {
          const r = e.currentTarget.getBoundingClientRect();
          setZoom({ x: ((e.clientX - r.left) / r.width) * 100, y: ((e.clientY - r.top) / r.height) * 100 });
        }}
        onMouseLeave={() => setZoom(null)}
      >
        <img
          src={pics[i]}
          alt={p.name}
          width={476}
          height={476}
          className="size-full object-contain p-[14px] transition-transform duration-150"
          style={zoom ? { transform: "scale(1.9)", transformOrigin: `${zoom.x}% ${zoom.y}%` } : undefined}
        />
        {saving(p) > 0 && <span className="absolute top-[12px] left-[12px] rounded-full bg-[#01aef1] px-[12px] text-[12px] leading-[26px] font-extrabold text-white">-{saving(p)}%</span>}
      </div>
      {pics.length > 1 && (
        <ul className="mt-[10px] flex gap-[8px] overflow-x-auto pb-[4px]">
          {pics.map((src, k) => (
            <li key={src} className="flex-none">
              <button type="button" aria-label={`Photo ${k + 1}`} aria-current={k === i} onClick={() => setI(k)} className={`size-[68px] cursor-pointer overflow-hidden rounded-[10px] border-2 bg-white p-[4px] ${k === i ? "border-[#01aef1]" : "border-[#d3e5f2] hover:border-[#01aef1] night:border-[#ffffff33]"}`}>
                <img src={src} alt="" width={68} height={68} loading="lazy" className="size-full object-contain" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function Buy({ p }: { p: ErpProduct }) {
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
  const facts = [
    { icon: I.shield, text: "Genuine product" },
    { icon: I.award, text: p.warranty ? `Warranty: ${p.warranty}` : "Manufacturer or supplier warranty" },
    { icon: I.truck, text: "Delivery in Dhaka and nationwide" },
  ];
  return (
    <div className="min-w-0">
      <div className="flex flex-wrap items-center gap-[8px]">
        {p.brand && <span className="rounded-full bg-[#04243a] px-[12px] text-[12px] leading-[24px] font-bold text-white night:bg-[#ffffff1f]">{p.brand}</span>}
        <span className={`inline-flex items-center gap-[6px] rounded-full px-[12px] text-[12px] leading-[24px] font-bold ${ok ? "bg-[#dcfce7] text-[#166534] night:bg-[#3ee08f26] night:text-[#3ee08f]" : "bg-[#ffedd5] text-[#9a3412] night:bg-[#ffc86126] night:text-[#ffc861]"}`}>
          <i className="size-[7px] rounded-full bg-current" />
          {ok ? "In Stock" : "Out of Stock"}
        </span>
        {p.stock_status === "pre_order" && <span className="rounded-full bg-[#e0e7ff] px-[12px] text-[12px] leading-[24px] font-bold text-[#3730a3]">Pre-order</span>}
      </div>
      <h1 className="mt-[10px] text-[27px] leading-[35px] font-extrabold max-[560px]:text-[21px] max-[560px]:leading-[29px]">{p.name}</h1>
      <dl className={`mt-[8px] flex flex-wrap gap-x-[22px] gap-y-[2px] text-[13px] leading-[22px] ${muted}`}>
        {p.model && (
          <div>
            <dt className="inline">Model: </dt>
            <dd className="inline font-bold text-[#04243a] night:text-white">{p.model}</dd>
          </div>
        )}
        <div>
          <dt className="inline">SKU: </dt>
          <dd className="inline font-bold text-[#04243a] night:text-white">{p.sku}</dd>
        </div>
        {p.mpns.length > 0 && (
          <div>
            <dt className="inline">MPN: </dt>
            <dd className="inline font-bold text-[#04243a] night:text-white">{p.mpns.join(", ")}</dd>
          </div>
        )}
        {p.origin && (
          <div>
            <dt className="inline">Origin: </dt>
            <dd className="inline font-bold text-[#04243a] night:text-white">{p.origin}</dd>
          </div>
        )}
      </dl>

      <div className="mt-[16px] flex flex-wrap items-baseline gap-[12px]">
        <b className={`text-[34px] leading-[42px] font-extrabold ${accent}`}>{p.price ? taka(p.price) : "Call for Price"}</b>
        {p.price > 0 && p.compare_at_price ? <s className={`text-[16px] ${muted}`}>{taka(p.compare_at_price)}</s> : null}
        {saving(p) > 0 && <span className="rounded-full bg-[#fee2e2] px-[10px] text-[12px] leading-[22px] font-bold text-[#b91c1c]">Save {taka((p.compare_at_price ?? 0) - p.price)}</span>}
      </div>
      {p.short_description && <p className={`mt-[10px] line-clamp-3 text-[14px] leading-[23px] font-normal ${muted}`}>{p.short_description}</p>}

      <div className="mt-[18px] flex flex-wrap items-center gap-[10px]">
        <div className="flex h-[48px] items-center rounded-full border border-[#c5dcec] bg-white night:border-[#ffffff26] night:bg-[#08263c]" role="group" aria-label="Quantity">
          <button type="button" aria-label="Less" onClick={() => setQty(Math.max(1, qty - 1))} className="size-[44px] cursor-pointer text-[20px] hover:text-[#01aef1]">
            −
          </button>
          <input aria-label="Quantity" type="number" min={1} value={qty} onChange={(e) => setQty(Math.max(1, Math.floor(Number(e.target.value)) || 1))} className="h-full w-[52px] bg-transparent text-center text-[15px] font-bold outline-none" />
          <button type="button" aria-label="More" onClick={() => setQty(qty + 1)} className="size-[44px] cursor-pointer text-[20px] hover:text-[#01aef1]">
            +
          </button>
        </div>
        <button type="button" onClick={add} className="h-[48px] cursor-pointer rounded-full bg-[#01aef1] px-[30px] text-[13px] font-bold text-white uppercase hover:bg-[#0189bc]">
          {have ? "Update Quote List" : "Add to Quote"}
        </button>
        <a href={whatsapp(`I want to know about: ${p.name} (${p.sku})`)} target="_blank" rel="noopener noreferrer" className="flex h-[48px] items-center rounded-full border border-[#1da851] px-[24px] text-[13px] font-bold text-[#168a41] uppercase hover:bg-[#1da851] hover:text-white night:text-[#4ade80]">
          WhatsApp
        </a>
      </div>

      <ul className="mt-[18px] flex flex-col gap-[8px]">
        {facts.map((f) => (
          <li key={f.text} className="flex items-center gap-[10px] text-[13px] leading-[20px] font-bold">
            <span className={accent}>
              <Icon d={f.icon} />
            </span>
            {f.text}
          </li>
        ))}
      </ul>

      {p.bulk_note && (
        <div className="mt-[20px] rounded-[14px] bg-[#04243a] bg-[radial-gradient(circle_at_90%_50%,#0b5a86,transparent_60%)] p-[18px] text-white night:border night:border-[#01aef155]">
          <b className="block text-[15px] leading-[22px] font-bold">Project or bulk order?</b>
          <p className="mt-[3px] text-[13px] leading-[21px] font-normal text-[#ffffffbf]">{p.bulk_note}</p>
          <div className="mt-[12px] flex flex-wrap gap-[10px]">
            <QuoteButton className="h-[40px] rounded-full bg-[#01aef1] px-[20px] text-[12px] font-bold uppercase hover:bg-white hover:text-[#04243a]">Request Project Price</QuoteButton>
            <a href={`tel:${PHONE}`} className="flex h-[40px] items-center rounded-full border border-[#ffffff80] px-[20px] text-[12px] font-bold hover:bg-white hover:text-[#04243a]">
              {PHONE}
            </a>
          </div>
        </div>
      )}
    </div>
  );
}

// the tabs: only the ones that have content (an empty ERP field leaves its tab out)
function Tabs({ p }: { p: ErpProduct }) {
  const tabs = [
    p.description.trim() && { id: "overview", label: "Overview" },
    p.specs.length > 0 && { id: "specs", label: "Specifications" },
    p.digital_files.length > 0 && { id: "docs", label: `Documents (${p.digital_files.length})` },
    p.video_urls.length > 0 && { id: "video", label: "Video" },
    { id: "qa", label: p.qa.length ? `Questions (${p.qa.length})` : "Questions" },
  ].filter(Boolean) as { id: string; label: string }[];
  const [on, setOn] = useState(tabs[0].id);
  const bar = useRef<HTMLDivElement>(null);

  // the tab that is on screen lights up
  useEffect(() => {
    const els = tabs.map((t) => document.getElementById(t.id)).filter(Boolean) as HTMLElement[];
    const seen = new IntersectionObserver((rows) => rows.forEach((r) => r.isIntersecting && setOn(r.target.id)), { rootMargin: "-160px 0px -60% 0px" });
    els.forEach((e) => seen.observe(e));
    return () => seen.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tabs.map((t) => t.id).join()]);

  const head = "mb-[14px] text-[22px] leading-[30px] font-extrabold";
  return (
    <>
      <div ref={bar} className="sticky top-[96px] z-[20] border-y border-[#d3e5f2] bg-white/95 backdrop-blur night:border-[#ffffff1f] night:bg-[#082438]/95 max-[1023px]:top-[72px]">
        <nav aria-label="Product sections" className={`${wrap} flex gap-[4px] overflow-x-auto`}>
          {tabs.map((t) => (
            <a key={t.id} href={`#${t.id}`} aria-current={on === t.id} className={`flex-none border-b-[3px] px-[16px] py-[12px] text-[14px] leading-[20px] font-bold whitespace-nowrap ${on === t.id ? "border-[#01aef1] text-[#0189bc] night:text-[#4fd0ff]" : "border-transparent hover:text-[#01aef1]"}`}>
              {t.label}
            </a>
          ))}
        </nav>
      </div>

      <div className={`${wrap} grid grid-cols-[1fr_300px] items-start gap-[30px] py-[30px] max-[960px]:grid-cols-1`}>
        <div className="min-w-0 [&>section]:scroll-mt-[160px] [&>section+section]:mt-[36px]">
          {p.description.trim() && (
            <section id="overview">
              <h2 className={head}>Overview</h2>
              <div className={`pdemo-text ${panel} p-[22px]`} dangerouslySetInnerHTML={{ __html: p.description }} />
            </section>
          )}
          {p.specs.length > 0 && (
            <section id="specs">
              <h2 className={head}>Specifications</h2>
              <div className="flex flex-col gap-[14px]">
                {p.specs.map((g) => (
                  <div key={g.name} className={`${panel} overflow-hidden`}>
                    <h3 className="bg-[#04243a] px-[18px] py-[9px] text-[12px] leading-[20px] font-bold tracking-[0.1em] text-white uppercase night:bg-[#ffffff14]">{g.name}</h3>
                    <dl>
                      {g.rows.map((r, k) => (
                        <div key={r.name + k} className={`grid grid-cols-[minmax(110px,230px)_1fr] gap-[14px] px-[18px] py-[9px] text-[14px] leading-[22px] max-[520px]:grid-cols-1 max-[520px]:gap-0 ${k % 2 ? "bg-[#f4faff] night:bg-[#ffffff08]" : ""}`}>
                          <dt className={`font-bold ${muted}`}>{r.name}</dt>
                          <dd className="font-normal">{r.value}</dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                ))}
              </div>
            </section>
          )}
          {p.digital_files.length > 0 && (
            <section id="docs">
              <h2 className={head}>Documents</h2>
              <ul className="grid grid-cols-2 gap-[12px] max-[560px]:grid-cols-1">
                {p.digital_files.map((f) => (
                  <li key={f.file_name}>
                    <a href={f.url} download className={`${panel} flex items-center gap-[12px] p-[14px] hover:!border-[#01aef1]`}>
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
            </section>
          )}
          {p.video_urls.length > 0 && (
            <section id="video">
              <h2 className={head}>Video</h2>
              <div className="grid gap-[12px]">
                {p.video_urls.map((u) => (
                  <iframe key={u} src={u} title="Product video" loading="lazy" allowFullScreen className="aspect-video w-full rounded-[14px] border-0" />
                ))}
              </div>
            </section>
          )}
          <section id="qa">
            <h2 className={head}>Questions</h2>
            {p.qa.map((q) => (
              <details key={q.question} className={`${panel} group mb-[10px] px-[18px] py-[12px]`}>
                <summary className="flex cursor-pointer list-none items-center justify-between gap-[12px] text-[14px] leading-[22px] font-bold">
                  {q.question}
                  <span className="text-[20px] text-[#01aef1] transition-transform group-open:rotate-45">+</span>
                </summary>
                <p className={`mt-[8px] text-[13px] leading-[22px] font-normal ${muted}`}>{q.answer}</p>
              </details>
            ))}
            <div className={`${panel} flex flex-wrap items-center justify-between gap-[14px] p-[18px]`}>
              <div>
                <b className="block text-[15px] leading-[22px]">Ask our engineers about this product</b>
                <span className={`text-[13px] ${muted}`}>Compatibility, quantity, installation: we will reply quickly.</span>
              </div>
              <a href={whatsapp(`Question about ${p.name} (${p.sku}): `)} target="_blank" rel="noopener noreferrer" className="flex h-[44px] items-center gap-[8px] rounded-full bg-[#01aef1] px-[22px] text-[13px] font-bold text-white uppercase hover:bg-[#0189bc]">
                <Icon d={I.mail} size={18} />
                Ask a Question
              </a>
            </div>
          </section>
        </div>

        <aside className="flex flex-col gap-[14px] max-[960px]:order-first">
          <div className={`${panel} p-[18px]`}>
            <b className="block text-[14px] leading-[22px]">At a glance</b>
            <dl className="mt-[8px] text-[13px] leading-[22px]">
              {[
                ["Brand", p.brand],
                ["Model", p.model],
                ["Category", p.category],
                ["Warranty", p.warranty],
                ["Origin", p.origin],
              ]
                .filter(([, v]) => v)
                .map(([k, v]) => (
                  <div key={k} className="flex justify-between gap-[10px] border-t border-[#e2eef7] py-[6px] first:border-0 night:border-[#ffffff14]">
                    <dt className={muted}>{k}</dt>
                    <dd className="text-right font-bold">{v}</dd>
                  </div>
                ))}
            </dl>
          </div>
          {p.solutions.length > 0 && (
            <div className={`${panel} p-[18px]`}>
              <b className="block text-[14px] leading-[22px]">Used in these solutions</b>
              <ul className="mt-[8px] flex flex-col gap-[6px]">
                {SOLUTIONS.filter((s) => p.solutions.includes(s.title)).map((s) => (
                  <li key={s.title}>
                    <Link href={s.href} className="flex items-center gap-[8px] text-[13px] font-bold hover:text-[#01aef1]">
                      <span className={accent}>
                        <Icon d={s.icon} size={18} />
                      </span>
                      {s.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
          {p.tags.length > 0 && (
            <ul className="flex flex-wrap gap-[6px]">
              {p.tags.map((t) => (
                <li key={t} className="rounded-full border border-[#c5dcec] px-[11px] text-[12px] leading-[24px] night:border-[#ffffff26]">
                  {t}
                </li>
              ))}
            </ul>
          )}
        </aside>
      </div>
    </>
  );
}

// A row of the other products of the category: one line that slides sideways, small cards, a quick add on each.
export function More({ p, list, base = "/product-demo" }: { p: ErpProduct; list: Related[]; base?: string }) {
  const quote = useQuote();
  const row = useRef<HTMLUListElement>(null);
  const [edge, setEdge] = useState({ start: true, end: false });
  if (!list.length) return null;
  const look = () => {
    const el = row.current;
    if (el) setEdge({ start: el.scrollLeft < 8, end: el.scrollLeft + el.clientWidth > el.scrollWidth - 8 });
  };
  const slide = (dir: 1 | -1) => row.current?.scrollBy({ left: dir * row.current.clientWidth * 0.85, behavior: "smooth" });
  const arrow = "flex size-[40px] cursor-pointer items-center justify-center rounded-full border border-[#c5dcec] bg-white text-[#0189bc] hover:border-[#01aef1] hover:bg-[#01aef1] hover:text-white disabled:cursor-default disabled:opacity-30 disabled:hover:border-[#c5dcec] disabled:hover:bg-white disabled:hover:text-[#0189bc] night:border-[#ffffff26] night:bg-[#0b2e48] night:text-[#4fd0ff]";
  return (
    <section className="bg-white py-[44px] text-left night:bg-[#082438]">
      <div className={wrap}>
        <div className="mb-[18px] flex flex-wrap items-end justify-between gap-[12px]">
          <div>
            <span className={`text-[12px] font-bold tracking-[0.14em] uppercase ${accent}`}>Keep exploring</span>
            <h2 className="text-[24px] leading-[32px] font-extrabold">More in {p.category}</h2>
          </div>
          <div className="flex items-center gap-[10px]">
            {p.category_href && (
              <Link href={`/category-demo${p.category_href}`} className="mr-[6px] flex h-[40px] items-center rounded-full border border-[#01aef1] px-[18px] text-[12px] font-bold uppercase hover:bg-[#01aef1] hover:text-white max-[480px]:hidden">
                See all
              </Link>
            )}
            <button type="button" aria-label="Previous products" disabled={edge.start} onClick={() => slide(-1)} className={arrow}>
              <Icon d="M15 5l-7 7 7 7" />
            </button>
            <button type="button" aria-label="Next products" disabled={edge.end} onClick={() => slide(1)} className={arrow}>
              <Icon d="M9 5l7 7-7 7" />
            </button>
          </div>
        </div>
        <ul ref={row} onScroll={look} className="d2-noscroll -mx-[15px] flex snap-x snap-mandatory scroll-px-[15px] gap-[14px] overflow-x-auto px-[15px] pt-[6px] pb-[14px] max-[640px]:gap-[10px]">
          {list.slice(0, 10).map((r) => {
            const on = quote.items.some((i) => i.id === r.id);
            const cut = r.compare_at_price && r.price && r.compare_at_price > r.price ? Math.round((1 - r.price / r.compare_at_price) * 100) : 0;
            return (
              <li key={r.id} className={`${panel} group relative flex w-[218px] flex-none snap-start flex-col overflow-hidden transition-all hover:-translate-y-[4px] hover:border-[#01aef1] hover:shadow-[0_18px_30px_-16px_rgba(1,174,241,0.7)] max-[640px]:w-[160px] ${on ? "!border-[#01aef1]" : ""}`}>
                <Link href={`${base}${r.href}`} className="relative block bg-white p-[14px] max-[640px]:p-[8px]">
                  <img src={r.image} alt={r.name} width={250} height={250} loading="lazy" className="aspect-[4/3] w-full object-contain transition-transform duration-300 group-hover:scale-[1.06]" />
                  {r.brand && <span className="absolute top-[8px] left-[8px] rounded-full bg-[#04243a] px-[9px] text-[10px] leading-[20px] font-bold text-white">{r.brand}</span>}
                  {cut > 0 && <span className="absolute top-[8px] right-[8px] rounded-full bg-[#01aef1] px-[8px] text-[10px] leading-[20px] font-extrabold text-white">-{cut}%</span>}
                </Link>
                <div className="flex flex-1 flex-col border-t border-[#e2eef7] p-[12px] night:border-[#ffffff14]">
                  <Link href={`${base}${r.href}`} className="line-clamp-2 h-[38px] text-[13px] leading-[19px] font-bold hover:text-[#01aef1]">
                    {r.name}
                  </Link>
                  <div className="mt-[8px] flex items-center justify-between gap-[8px]">
                    <div className="min-w-0">
                      <b className={`block text-[16px] leading-[22px] ${accent}`}>{r.price ? taka(r.price) : "Call for Price"}</b>
                      {cut > 0 && r.compare_at_price ? <s className={`block text-[11px] leading-[14px] ${muted}`}>{taka(r.compare_at_price)}</s> : null}
                    </div>
                    <button
                      type="button"
                      aria-label={on ? `${r.name} is in the quote list` : `Add ${r.name} to the quote list`}
                      aria-pressed={on}
                      onClick={() => !on && quote.add({ id: r.id, name: r.name, image: r.image, price: r.price ? taka(r.price) : null })}
                      className={`flex size-[38px] flex-none cursor-pointer items-center justify-center rounded-full ${on ? "bg-[#04243a] text-white night:bg-[#ffffff26]" : "bg-[#01aef1] text-white hover:bg-[#0189bc]"}`}
                    >
                      <Icon d={on ? "M5 12l5 5 9-10" : "M12 5v14M5 12h14"} size={18} />
                    </button>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
        {p.category_href && (
          <Link href={`/category-demo${p.category_href}`} className="mt-[6px] hidden h-[42px] items-center justify-center rounded-full border border-[#01aef1] text-[12px] font-bold uppercase max-[480px]:flex">
            See all {p.category}
          </Link>
        )}
      </div>
    </section>
  );
}

// A floating bar with the price, shown once the buy box has scrolled out of view
function PriceBar({ p, target }: { p: ErpProduct; target: React.RefObject<HTMLDivElement | null> }) {
  const [show, setShow] = useState(false);
  const quote = useQuote();
  useEffect(() => {
    const el = target.current;
    if (!el) return;
    const seen = new IntersectionObserver(([r]) => setShow(!r.isIntersecting && r.boundingClientRect.top < 0));
    seen.observe(el);
    return () => seen.disconnect();
  }, [target]);
  if (!show) return null;
  const have = quote.items.some((i) => i.id === p.id);
  return (
    <div className="d2-quotebar dcore-fade fixed inset-x-0 bottom-0 z-[9000] border-t border-[#01aef1] bg-[#04243a] text-white shadow-[0_-12px_30px_-10px_rgba(0,0,0,0.5)]">
      <div className={`${wrap} flex items-center gap-[14px] py-[9px]`}>
        <img src={p.gallery[0] ?? "/image/no-image.svg"} alt="" className="size-[44px] flex-none rounded-[8px] bg-white object-contain max-[480px]:hidden" />
        <span className="min-w-0 flex-1 truncate text-[14px] leading-[20px] font-bold">{p.name}</span>
        <b className="flex-none text-[18px] text-[#4fd0ff]">{p.price ? taka(p.price) : "Call for Price"}</b>
        <button type="button" onClick={() => (have ? quote.open() : quote.add({ id: p.id, name: p.name, image: p.gallery[0] ?? "", price: p.price ? taka(p.price) : null }))} className="h-[42px] flex-none cursor-pointer rounded-full bg-[#01aef1] px-[22px] text-[12px] font-bold uppercase hover:bg-white hover:text-[#04243a]">
          {have ? "View Quote" : "Add to Quote"}
        </button>
      </div>
    </div>
  );
}

// One design for every product: all content comes from the ERP product.
export default function ProductView({ p, related }: { p: ErpProduct; related: Related[] }) {
  const buy = useRef<HTMLDivElement>(null);
  const crumb = "hover:text-[#4fd0ff]";
  const sep = <span className="px-[8px]">›</span>;
  return (
    <div className="text-left text-[#04243a] night:text-white">
      <nav aria-label="Breadcrumb" className="bg-[#04243a] text-[12px] leading-[20px] text-[#ffffff99]">
        <div className={`${wrap} py-[10px]`}>
          <Link href="/home-demo-2" className={crumb}>
            Home
          </Link>
          {p.parent_category && (
            <>
              {sep}
              <Link href={p.parent_category_href} className={crumb}>
                {p.parent_category}
              </Link>
            </>
          )}
          {p.category && (
            <>
              {sep}
              <Link href={`/category-demo${p.category_href}`} className={crumb}>
                {p.category}
              </Link>
            </>
          )}
          {sep}
          <span className="text-white">{p.model || p.name}</span>
        </div>
      </nav>
      <div className={`${wrap} grid grid-cols-[minmax(0,460px)_1fr] gap-[36px] py-[28px] max-[900px]:grid-cols-1 max-[900px]:gap-[20px]`}>
        <Gallery p={p} />
        <div ref={buy}>
          <Buy p={p} />
        </div>
      </div>
      <Tabs p={p} />
      <More p={p} list={related} />
      <PriceBar p={p} target={buy} />
    </div>
  );
}
