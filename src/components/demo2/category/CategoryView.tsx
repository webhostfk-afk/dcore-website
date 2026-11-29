"use client";
/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { useEffect } from "react";
import { SOLUTIONS, whatsapp } from "@/components/demo/demo-data";
import { QuoteButton } from "@/components/demo/Quote";
import { useCatalog } from "@/lib/cat-admin/store";
import { orderedBrands, type Category, type Product, type Seed } from "@/lib/cat-admin/types";
import ProductList from "./ProductList";

const wrap = "mx-auto w-full max-w-[1180px] px-[15px]";
const panel = "rounded-[14px] border border-[#d3e5f2] bg-white night:border-[#ffffff1f] night:bg-[#0b2e48]";
const muted = "text-[#4a6278] night:text-[#ffffffa6]";

// the picture of the hero: the one chosen in the admin, else the photos of up to three products
function HeroPicture({ c, products }: { c: Category; products: Product[] }) {
  if (c.heroImage) return <img src={c.heroImage} alt={c.name} className="h-auto max-h-[340px] w-full max-w-[460px] object-contain" />;
  const photos = products.filter((p) => p.image).slice(0, 3);
  const spot = ["z-[1] w-[46%]", "z-[2] -ml-[8%] w-[54%]", "z-[1] -ml-[8%] w-[46%]"];
  return (
    <div className="flex w-full max-w-[480px] items-center justify-center">
      {photos.map((p, i) => (
        <span key={p.id} className={`block rounded-[18px] bg-white p-[8px] shadow-[0_24px_40px_-18px_#000000] ${spot[photos.length === 1 ? 1 : i]}`}>
          <img src={p.image} alt={p.name} className="block aspect-square w-full object-contain" />
        </span>
      ))}
    </div>
  );
}

function Hero({ c, products, logos }: { c: Category; products: Product[]; logos: Record<string, string> }) {
  const brands = orderedBrands(c, products).filter((b) => !c.hiddenBrands.includes(b));
  const stats = [
    { value: products.length, label: "Models" },
    { value: orderedBrands(c, products).length, label: "Brands" },
    { value: products.filter((p) => p.inStock).length, label: "In stock" },
  ];
  const crumb = "hover:text-[#4fd0ff]";
  return (
    <section className="bg-[#04243a] bg-[radial-gradient(circle_at_78%_45%,#0b5a86,transparent_52%),linear-gradient(#ffffff0a_1px,transparent_1px),linear-gradient(90deg,#ffffff0a_1px,transparent_1px)] bg-[size:100%_100%,38px_38px,38px_38px] text-left text-white">
      <div className={`${wrap} grid grid-cols-[1.2fr_1fr] items-center gap-[30px] py-[34px] max-[860px]:grid-cols-1`}>
        <div className="min-w-0">
          <nav aria-label="Breadcrumb" className="text-[12px] leading-[20px] text-[#ffffff99]">
            <Link href="/home-demo-2" className={crumb}>
              Home
            </Link>
            <span className="px-[8px]">›</span>
            {c.parent && (
              <>
                <Link href={c.parentHref} className={crumb}>
                  {c.parent}
                </Link>
                <span className="px-[8px]">›</span>
              </>
            )}
            <span className="text-white">{c.name}</span>
          </nav>
          <h1 className="mt-[10px] text-[46px] leading-[54px] font-extrabold break-words max-[560px]:text-[32px] max-[560px]:leading-[40px]">
            {c.headline || c.accent ? c.headline : c.name} <span className="text-[#01aef1]">{c.accent}</span>
          </h1>
          {c.description && <p className="mt-[8px] max-w-[540px] text-[15px] leading-[26px] font-normal text-[#ffffffbf]">{c.description}</p>}
          {products.length > 0 && (
            <ul className="mt-[16px] flex flex-wrap gap-x-[26px] gap-y-[8px]">
              {stats
                .filter((s) => s.value > 0)
                .map((s) => (
                  <li key={s.label} className="flex items-baseline gap-[7px]">
                    <b className="text-[26px] leading-[32px] font-extrabold text-[#01aef1]">{s.value}</b>
                    <span className="text-[13px] text-[#ffffffbf]">{s.label}</span>
                  </li>
                ))}
            </ul>
          )}
          <div className="mt-[20px] flex flex-wrap gap-[12px]">
            {c.quoteLabel && <QuoteButton className="h-[46px] rounded-full bg-[#01aef1] px-[28px] text-[13px] font-bold uppercase hover:bg-[#0189bc]">{c.quoteLabel}</QuoteButton>}
            {c.talkLabel && (
              <a href={whatsapp(`I want to talk about ${c.name}.`)} target="_blank" rel="noopener noreferrer" className="flex h-[46px] items-center rounded-full border border-[#ffffff80] px-[28px] text-[13px] font-bold uppercase hover:bg-white hover:text-[#04243a]">
                {c.talkLabel}
              </a>
            )}
          </div>
        </div>
        <div className="flex justify-center max-[860px]:hidden">
          <HeroPicture c={c} products={products} />
        </div>
      </div>
      {c.showBrands && brands.length > 0 && (
        <div className="border-t border-[#ffffff1f]">
          <ul className={`${wrap} flex flex-wrap items-center gap-[10px] py-[14px]`}>
            <li className="mr-[6px] text-[12px] font-bold tracking-[0.1em] text-[#ffffff99] uppercase">Brands</li>
            {brands.slice(0, 8).map((b) => (
              <li key={b} className="flex h-[38px] items-center rounded-[8px] bg-white px-[12px] text-[13px] font-extrabold text-[#04243a]">
                {logos[b.toLowerCase()] ? <img src={logos[b.toLowerCase()]} alt={b} className="h-[28px] w-auto" /> : b}
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  );
}

// the guide, the questions and the related solutions; every empty part is left out
function Extra({ c }: { c: Category }) {
  const guide = c.guide.filter((g) => g.title || g.text);
  const faq = c.faq.filter((f) => f.title && f.text);
  const solutions = SOLUTIONS.filter((s) => c.solutions.includes(s.title));
  if (!guide.length && !faq.length && !solutions.length) return null;
  return (
    <section className="bg-white py-[46px] text-left text-[#04243a] night:bg-[#082438] night:text-white">
      <div className={wrap}>
        {guide.length > 0 && (
          <div className="mb-[40px]">
            <h2 className="text-[26px] leading-[34px] font-extrabold">{c.guideTitle || `How to Choose: ${c.name}`}</h2>
            <ol className="mt-[18px] grid grid-cols-4 gap-[14px] max-[900px]:grid-cols-2 max-[520px]:grid-cols-1">
              {guide.map((g, i) => (
                <li key={i} className={`${panel} p-[18px]`}>
                  <span className="flex size-[34px] items-center justify-center rounded-full bg-[#01aef1] text-[14px] font-extrabold text-white">{i + 1}</span>
                  <b className="mt-[10px] block text-[15px] leading-[22px] font-bold">{g.title}</b>
                  <p className={`mt-[4px] text-[13px] leading-[21px] font-normal ${muted}`}>{g.text}</p>
                </li>
              ))}
            </ol>
          </div>
        )}
        <div className={`grid gap-[30px] max-[860px]:grid-cols-1 ${faq.length && solutions.length ? "grid-cols-[1.3fr_1fr]" : "grid-cols-1"}`}>
          {faq.length > 0 && (
            <div>
              <h2 className="mb-[12px] text-[22px] leading-[30px] font-extrabold">Common Questions</h2>
              {faq.map((f, i) => (
                <details key={i} className={`${panel} group mb-[10px] px-[18px] py-[12px]`}>
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-[12px] text-[14px] leading-[22px] font-bold">
                    {f.title}
                    <span className="text-[20px] text-[#01aef1] transition-transform group-open:rotate-45">+</span>
                  </summary>
                  <p className={`mt-[8px] text-[13px] leading-[22px] font-normal ${muted}`}>{f.text}</p>
                </details>
              ))}
            </div>
          )}
          {solutions.length > 0 && (
            <div>
              <h2 className="mb-[12px] text-[22px] leading-[30px] font-extrabold">Related Solutions</h2>
              <ul className="flex flex-col gap-[10px]">
                {solutions.map((s) => (
                  <li key={s.title}>
                    <Link href={s.href} className={`${panel} flex items-center gap-[14px] p-[14px] transition-colors hover:!border-[#01aef1]`}>
                      <span className="flex size-[44px] flex-none items-center justify-center rounded-[12px] bg-[#e5f6fe] text-[#0189bc] night:bg-[#01aef126] night:text-[#4fd0ff]">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <path d={s.icon} />
                        </svg>
                      </span>
                      <span className="min-w-0">
                        <b className="block text-[14px] leading-[22px] font-bold">{s.title}</b>
                        <span className={`block text-[12px] leading-[19px] font-normal ${muted}`}>{s.text}</span>
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

// One design for every category: all content comes from the category and its products.
export default function CategoryView({ slug, seed, logos }: { slug: string; seed: Seed; logos: Record<string, string> }) {
  const { categories, products, ready } = useCatalog(seed);
  const c = categories.find((x) => x.slug === slug);
  const own = products.filter((p) => p.category === slug);

  useEffect(() => {
    if (!c) return;
    document.title = c.seoTitle || `${c.name} | D CORE Solutions`;
    document.querySelector('meta[name="description"]')?.setAttribute("content", c.seoDescription || c.description);
  }, [c]);

  const others = categories.filter((x) => x.on && x.slug !== slug);
  return (
    <>
      {/* demo only: switch between the categories and open the admin */}
      <div className="border-b border-[#f1dfb5] bg-[#fff6e5] text-[13px] text-[#7a4c00] night:border-[#ffffff14] night:bg-[#33270a] night:text-[#ffc861]">
        <div className={`${wrap} flex flex-wrap items-center gap-x-[16px] gap-y-[4px] py-[6px] text-left`}>
          <b>Demo:</b>
          {[...(c ? [c] : []), ...others].sort((a, b) => a.name.localeCompare(b.name)).map((x) => (
            <Link key={x.slug} href={`/category-demo/${x.slug}`} className={x.slug === slug ? "font-extrabold underline" : "hover:underline"}>
              {x.name}
            </Link>
          ))}
          <Link href="/category-admin" className="ml-auto font-extrabold hover:underline">
            Open Admin →
          </Link>
        </div>
      </div>

      {c && c.on ? (
        <>
          <Hero c={c} products={own} logos={logos} />
          {/* the key starts the filters afresh for another category */}
          <ProductList key={c.slug} category={c} products={own} />
          <Extra c={c} />
        </>
      ) : (
        <div className="px-[15px] py-[90px] text-center text-[#04243a] night:text-white">
          <h1 className="text-[26px] font-extrabold">{!ready ? "Loading…" : c ? "This category is switched off" : "Category not found"}</h1>
          {ready && <p className="mt-[8px] text-[14px]">Create it or switch it on in the demo admin.</p>}
        </div>
      )}
    </>
  );
}
