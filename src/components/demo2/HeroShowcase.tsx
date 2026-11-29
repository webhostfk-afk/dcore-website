"use client";
/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useQuote } from "@/components/demo/Quote";
import CorporateSlide from "./CorporateSlide";
import { SLIDES } from "./slides";

const DELAY = 6500;

// The soft ribbon behind the product: many thin lines that follow one wave.
function Wave() {
  return (
    <svg viewBox="0 0 1440 600" preserveAspectRatio="none" aria-hidden="true" className="dcore-wave pointer-events-none absolute inset-0 size-full">
      <defs>
        <linearGradient id="d2-wave" x1="0" x2="1">
          <stop offset="0" stopColor="#01aef1" stopOpacity="0" />
          <stop offset="0.55" stopColor="#01aef1" stopOpacity="0.38" />
          <stop offset="1" stopColor="#0a6f9f" stopOpacity="0.25" />
        </linearGradient>
      </defs>
      {Array.from({ length: 34 }, (_, i) => (
        <path
          key={i}
          d={`M0 ${380 + i * 3} C 260 ${290 + i * 7}, 520 ${520 - i * 2}, 800 ${390 - i * 1.5} S 1180 ${60 + i * 9}, 1440 ${170 + i * 8}`}
          fill="none"
          stroke="url(#d2-wave)"
          strokeWidth="1.2"
        />
      ))}
    </svg>
  );
}

const arrow = "flex size-[46px] cursor-pointer items-center justify-center rounded-full bg-white night:bg-[#0b2e48] text-[#0189bc] night:text-[#4fd0ff] shadow-[0_4px_14px_rgba(0,0,0,0.12)] hover:bg-[#01aef1] night:hover:bg-[#01aef1] hover:text-white night:hover:text-white max-[760px]:size-[38px]";

export default function HeroShowcase() {
  const { add, items, open } = useQuote();
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const touch = useRef<number | null>(null);
  const n = SLIDES.length;
  const go = (k: number) => setI((k + n) % n);
  const company = SLIDES[i].kind === "company"; // that slide has its own dark background

  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setTimeout(() => setI((i + 1) % n), DELAY);
    return () => clearTimeout(t);
  }, [i, n, paused]);

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Highlights"
      className="relative -mt-[var(--d2-head)] overflow-hidden bg-[linear-gradient(180deg,#ffffff_0%,#eef9fe_70%,#ffffff_100%)] night:bg-[linear-gradient(180deg,#061c2e_0%,#0a3452_70%,#061c2e_100%)] pt-[var(--d2-head)]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onTouchStart={(e) => (touch.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        const moved = touch.current === null ? 0 : e.changedTouches[0].clientX - touch.current;
        if (Math.abs(moved) > 50) go(moved < 0 ? i + 1 : i - 1);
      }}
    >
      <Wave />
      {/* the dark backdrop of the company slide, from under the header to the bottom */}
      <div aria-hidden="true" className={`absolute inset-x-0 top-[var(--d2-head)] bottom-0 bg-[#04243a] bg-[radial-gradient(circle_at_78%_40%,#0b5a86,transparent_52%),linear-gradient(#ffffff0a_1px,transparent_1px),linear-gradient(90deg,#ffffff0a_1px,transparent_1px)] bg-[size:100%_100%,38px_38px,38px_38px] transition-opacity duration-700 ${company ? "opacity-100" : "opacity-0"}`} />
      {/* all slides share one grid cell, so the tallest one sets the height and nothing jumps */}
      <div className="relative grid">
        {SLIDES.map((s, k) => {
          const on = k === i;
          if (s.kind === "company") return <CorporateSlide key={s.title} s={s} on={on} />;
          const added = s.products.every((p) => items.some((x) => x.id === p.id));
          const addAll = () => s.products.forEach((p) => add({ id: p.id, name: p.name, image: p.image, price: p.price }));
          return (
            <div key={s.title} inert={!on} className={`col-start-1 row-start-1 mx-auto grid w-full max-w-[1180px] grid-cols-[5fr_7fr] items-center gap-[20px] px-[15px] pb-[100px] max-[860px]:grid-cols-1 max-[860px]:content-start max-[860px]:pb-[80px] ${on ? "" : "invisible"}`}>
              <div className={`min-w-0 transition-all duration-700 max-[860px]:order-2 max-[860px]:text-center ${on ? "translate-x-0 opacity-100" : "-translate-x-[60px] opacity-0"}`}>
                <div className="flex flex-wrap items-center gap-[18px] max-[860px]:justify-center max-[860px]:gap-[14px]">
                  {s.logos.map((b) => (
                    <img key={b.src} src={b.src} alt={b.alt} className="h-[46px] w-auto mix-blend-multiply night:rounded-[10px] night:bg-white night:p-[6px] night:mix-blend-normal max-[860px]:h-[38px]" />
                  ))}
                </div>
                <h2 className="mt-[12px] text-[66px] leading-[1.02] font-extrabold tracking-[-0.01em] text-[#01aef1] uppercase max-[1200px]:text-[52px] max-[560px]:text-[38px]">{s.title}</h2>
                <p className="mt-[12px] text-[16px] leading-[26px] font-bold tracking-[0.26em] text-[#04243a] uppercase night:text-white max-[560px]:text-[12px] max-[560px]:tracking-[0.16em]">{s.subtitle}</p>
                {/* the products in the picture, each with its price */}
                <ul className="mt-[16px] flex max-w-[400px] flex-col gap-[7px] max-[860px]:mx-auto">
                  {s.products.map((p) => (
                    <li key={p.id}>
                      <Link href={p.href} className="flex items-center justify-between gap-[12px] rounded-full border border-[#cfe6f5] bg-white py-[6px] pr-[16px] pl-[18px] text-left text-[14px] leading-[22px] text-[#04243a] transition-colors hover:border-[#01aef1] night:border-[#ffffff24] night:bg-[#ffffff0f] night:text-white night:hover:border-[#01aef1]">
                        <span className="truncate font-bold">{p.short}</span>
                        <b className="flex-none font-extrabold text-[#0189bc] night:text-[#4fd0ff]">{p.price}</b>
                      </Link>
                    </li>
                  ))}
                </ul>
                <div className="mt-[20px] flex flex-wrap gap-[12px] max-[860px]:justify-center">
                  <button type="button" onClick={() => (added ? open() : addAll())} className="h-[46px] cursor-pointer rounded-full bg-[#01aef1] px-[28px] text-[13px] font-bold text-white uppercase hover:bg-[#0189bc]">
                    {added ? "✓ View Quote List" : "Add All to Quote"}
                  </button>
                  <Link href={s.href} className="flex h-[46px] items-center rounded-full border border-[#04243a] px-[28px] text-[13px] font-bold text-[#04243a] uppercase hover:bg-[#04243a] hover:text-white night:border-white night:text-white night:hover:text-white">
                    View All
                  </Link>
                </div>
              </div>
              {/* one picture with all the products; in the dark a soft light stands behind them */}
              <div className={`flex min-w-0 justify-center transition-all delay-100 duration-700 night:bg-[radial-gradient(closest-side,#4fd0ff52,transparent)] max-[860px]:order-1 ${on ? "translate-x-0 scale-100 opacity-100" : "translate-x-[80px] scale-90 opacity-0"}`}>
                <img src={s.image.src} alt={s.image.alt} width={760} height={580} loading="lazy" className="h-auto max-h-[max(300px,calc(100dvh-250px))] w-full max-w-[660px] object-contain max-[860px]:max-h-[270px]" />
              </div>
            </div>
          );
        })}
      </div>

      <div className="absolute inset-x-0 bottom-[28px] mx-auto flex w-full max-w-[1180px] items-center gap-[14px] px-[15px] max-[860px]:bottom-[18px] max-[860px]:justify-center">
        <button type="button" aria-label="Previous slide" onClick={() => go(i - 1)} className={arrow}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M15 5l-7 7 7 7" />
          </svg>
        </button>
        <button type="button" aria-label="Next slide" onClick={() => go(i + 1)} className={arrow}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M9 5l7 7-7 7" />
          </svg>
        </button>
        <div className="ml-[8px] flex gap-[7px]">
          {SLIDES.map((s, k) => (
            <button key={s.title} type="button" aria-label={`Slide ${k + 1}`} aria-current={k === i} onClick={() => go(k)} className={`h-[8px] cursor-pointer rounded-full transition-all ${k === i ? "w-[28px] bg-[#01aef1]" : company ? "w-[8px] bg-[#ffffff4d]" : "w-[8px] bg-[#04243a33] night:bg-[#ffffff4d]"}`} />
          ))}
        </div>
      </div>
    </section>
  );
}
