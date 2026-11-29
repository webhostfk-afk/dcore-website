"use client";
/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { home } from "@/data/home";
import { Search } from "@/components/layout/HeaderParts";
import { useQuote } from "@/components/demo/Quote";

const COMPANY = [
  { label: "About Us", href: "/about-us" },
  { label: "Solutions", href: "/home-demo-2#solutions" },
  { label: "Projects", href: "/home-demo-2#projects" },
  { label: "Brands", href: "/brands" },
  { label: "Blog", href: "/blog" },
  { label: "Contact Us", href: "/contact" },
];
const SHOP = home.menu.map((m) => ({ label: m.label, href: m.href }));
const textBtn = "flex h-[44px] cursor-pointer items-center gap-[6px] text-[15px] font-bold whitespace-nowrap uppercase";
const round = "relative flex size-[48px] flex-none cursor-pointer items-center justify-center rounded-full bg-[#f1f3f6] night:bg-[#ffffff14] text-[#04243a] night:text-white hover:bg-[#01aef1] night:hover:bg-[#01aef1] hover:text-white night:hover:text-white max-[560px]:size-[40px]";

function Icon({ d, size = 22 }: { d: string; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={d} />
    </svg>
  );
}

type Menu = "shop" | "company" | "all" | null;

function Dropdown({ id, label, links, active, set }: { id: "company"; label: string; links: { label: string; href: string }[]; active: Menu; set: (m: Menu) => void }) {
  const on = active === id;
  return (
    <div className="relative max-[1023px]:hidden" onMouseEnter={() => set(id)} onMouseLeave={() => set(null)}>
      <button type="button" aria-expanded={on} onClick={() => set(on ? null : id)} className={`${textBtn} ${on ? "text-[#01aef1]" : "text-black night:text-white"}`}>
        {label}
        <Icon d="M6 9l6 6 6-6" size={16} />
      </button>
      {on && (
        <ul className="absolute top-full left-1/2 z-[10] w-[240px] -translate-x-1/2 rounded-[14px] border border-[#0000000f] night:border-[#ffffff14] bg-white night:bg-[#0b2e48] p-[8px] shadow-[0_24px_50px_-18px_rgba(0,39,65,0.35)]">
          {links.map((l) => (
            <li key={l.href}>
              <Link href={l.href} onClick={() => set(null)} className="block rounded-[8px] px-[12px] py-[7px] text-[14px] leading-[20px] font-normal text-black night:text-white hover:bg-[#f0fafe] hover:text-[#01aef1] night:hover:text-[#01aef1] night:hover:bg-[#ffffff14]">
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

// "Shop": a wide drop-down with the main categories and their first sub-categories. The wrapper is as tall as the header, so the
// mouse can travel into the panel without crossing a gap that would close it.
function ShopMenu({ active, set }: { active: Menu; set: (m: Menu) => void }) {
  const on = active === "shop";
  return (
    <div className="flex h-full items-center max-[1023px]:hidden" onMouseEnter={() => set("shop")} onMouseLeave={() => set(null)}>
      <button type="button" aria-expanded={on} onClick={() => set(on ? null : "shop")} className={`${textBtn} ${on ? "text-[#01aef1]" : "text-black night:text-white"}`}>
        Shop
        <Icon d="M6 9l6 6 6-6" size={16} />
      </button>
      {on && (
        <div className="dcore-fade absolute inset-x-0 top-full z-[10] px-[15px]">
          <div className="d2-scroll mx-auto grid max-h-[calc(100dvh-150px)] w-full max-w-[1180px] grid-cols-4 gap-x-[24px] gap-y-[20px] overflow-y-auto rounded-b-[16px] border border-[#0000001a] bg-white p-[24px] text-left shadow-[0_30px_50px_-22px_rgba(0,39,65,0.45)] night:border-[#ffffff1f] night:bg-[#0b2e48]">
            {home.menu.map((c) => (
              <div key={c.href}>
                <Link href={c.href} onClick={() => set(null)} className="block text-[15px] leading-[24px] font-bold text-[#01aef1] hover:underline">
                  {c.label}
                </Link>
                <ul>
                  {c.children?.slice(0, 5).map((s) => (
                    <li key={s.href}>
                      <Link href={s.href} onClick={() => set(null)} className="block text-[13px] leading-[24px] font-normal text-[#000000b3] hover:text-[#01aef1] night:text-[#ffffffb3] night:hover:text-[#4fd0ff]">
                        {s.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

// Light header of demo 2: see-through on top of the slider, white once the page is scrolled.
export default function Demo2Header() {
  const { items, open } = useQuote();
  const [menu, setMenu] = useState<Menu>(null);
  const [scrolled, setScrolled] = useState(false);
  const [searching, setSearching] = useState(false); // small screens: the search panel under the header
  const header = useRef<HTMLElement>(null);
  const panel = useRef<HTMLDivElement>(null);

  // the open search panel takes the cursor, and closes with Escape or a tap outside the header
  useEffect(() => {
    if (!searching) return;
    const focus = setTimeout(() => panel.current?.querySelector("input")?.focus({ preventScroll: true }), 60);
    const outside = (e: PointerEvent) => !header.current?.contains(e.target as Node) && setSearching(false);
    const escape = (e: KeyboardEvent) => e.key === "Escape" && setSearching(false);
    document.addEventListener("pointerdown", outside);
    document.addEventListener("keydown", escape);
    return () => {
      clearTimeout(focus);
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("keydown", escape);
    };
  }, [searching]);
  const l = home.logo;

  useEffect(() => {
    const f = () => setScrolled(window.scrollY > 20);
    f();
    window.addEventListener("scroll", f, { passive: true });
    return () => window.removeEventListener("scroll", f);
  }, []);

  return (
    <header ref={header} className={`sticky top-0 z-[100] h-[var(--d2-head)] transition-colors duration-300 ${scrolled || searching || menu === "all" || menu === "shop" ? "bg-white night:bg-[#0b2e48] shadow-[0_8px_24px_-16px_rgba(0,0,0,0.35)]" : "bg-transparent"}`}>
      <div className="mx-auto flex h-[96px] w-full max-w-[1180px] items-center gap-[24px] px-[15px] max-[1023px]:h-[72px] max-[1023px]:gap-[10px] max-[379px]:gap-[7px]">
        <Link href="/home-demo-2" className="mr-auto flex-none">
          <img src={l.src} width={l.width} height={l.height} alt={l.alt} className="h-[56px] w-auto night:hidden max-[560px]:h-[40px]" />
          <img src="/image/logo/dcore-light.png" width={l.width} height={l.height} alt={l.alt} className="hidden night:block h-[56px] w-auto max-[560px]:h-[40px]" />
        </Link>
        {/* the search box of the shop. On small screens it floats under the header, so opening it moves nothing on the page. */}
        <div
          ref={panel}
          id="d2-search"
          className={`d2-search w-[300px] min-w-0 max-[1180px]:w-[220px] max-[1023px]:absolute max-[1023px]:inset-x-0 max-[1023px]:top-full max-[1023px]:z-[5] max-[1023px]:w-auto max-[1023px]:border-t max-[1023px]:border-[#0000000f] max-[1023px]:bg-white max-[1023px]:px-[15px] max-[1023px]:py-[12px] max-[1023px]:shadow-[0_24px_30px_-20px_rgba(0,0,0,0.4)] max-[1023px]:transition-all max-[1023px]:duration-300 max-[1023px]:ease-out night:max-[1023px]:border-[#ffffff14] night:max-[1023px]:bg-[#082438] ${searching ? "" : "max-[1023px]:invisible max-[1023px]:-translate-y-[10px] max-[1023px]:opacity-0"}`}
        >
          <Search onDone={() => setSearching(false)} />
        </div>
        <ShopMenu active={menu} set={setMenu} />
        <Dropdown id="company" label="Company" links={COMPANY} active={menu} set={setMenu} />
        <a href="#" data-popup={379} className={`${textBtn} text-[#0189bc] night:text-[#4fd0ff] hover:text-[#04243a] night:hover:text-white max-[1180px]:hidden`}>
          <Icon d="M4 8h16v12H4zM9 8V4h6v4M4 13h16" />
          Corporate Deal
        </a>
        <Link href="/pc-builder" className="flex h-[48px] flex-none items-center rounded-full border border-[#01aef1] px-[24px] text-[14px] font-bold whitespace-nowrap text-[#0189bc] night:text-[#4fd0ff] hover:bg-[#01aef1] hover:text-white night:hover:text-white max-[1023px]:hidden">
          PC Builder
        </Link>
        <button
          type="button"
          aria-label={searching ? "Close search" : "Open search"}
          aria-expanded={searching}
          aria-controls="d2-search"
          onClick={() => {
            setMenu(null);
            setSearching(!searching);
          }}
          className={`${round} min-[1024px]:!hidden ${searching ? "!bg-[#01aef1] !text-white" : ""}`}
        >
          <Icon d={searching ? "M6 6l12 12M18 6L6 18" : "M11 4a7 7 0 100 14 7 7 0 000-14zM20 20l-4-4"} />
        </button>
        <button type="button" aria-label={`Quote list, ${items.length} products`} title="Quote list" onClick={open} className={round}>
          <Icon d="M8 4H5v17h14V4h-3M8 3h8v4H8zM8 12h8M8 16h5" />
          <span className="absolute -top-[2px] -right-[2px] flex h-[19px] min-w-[19px] items-center justify-center rounded-full bg-[#01aef1] px-[4px] text-[11px] leading-none font-bold text-white">{items.length}</span>
        </button>
        <Link href="/login" aria-label="Account" title="Account" className={round}>
          <Icon d="M12 12a4 4 0 100-8 4 4 0 000 8zM4 21c1-5 15-5 16 0" />
        </Link>
        <button type="button" aria-label="Menu" aria-expanded={menu === "all"} onClick={() => {
            setSearching(false);
            setMenu(menu === "all" ? null : "all");
          }} className={`${round} min-[1024px]:!hidden`}>
          <Icon d="M4 7h16M4 12h16M4 17h16" />
        </button>
      </div>

      {menu === "all" && (
        <nav aria-label="Menu" className="d2-scroll absolute inset-x-0 top-full max-h-[calc(100dvh-150px)] overflow-y-auto border-t border-[#0000000f] night:border-[#ffffff14] bg-white night:bg-[#0b2e48] p-[15px] shadow-[0_24px_40px_-20px_rgba(0,0,0,0.35)] min-[1024px]:hidden">
          {[
            { title: "Company", links: [...COMPANY, { label: "PC Builder", href: "/pc-builder" }] },
            { title: "Shop", links: SHOP },
          ].map((g) => (
            <div key={g.title} className="mb-[12px]">
              <b className="block text-[12px] tracking-[0.1em] text-[#01aef1] uppercase">{g.title}</b>
              <ul className="grid grid-cols-2 gap-x-[12px]">
                {g.links.map((x) => (
                  <li key={x.href}>
                    <Link href={x.href} onClick={() => setMenu(null)} className="block py-[6px] text-[14px] leading-[20px] font-bold text-black night:text-white">
                      {x.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <a href="#" data-popup={379} onClick={() => setMenu(null)} className="block text-[14px] font-bold text-[#0189bc] night:text-[#4fd0ff]">
            Corporate Deal
          </a>
        </nav>
      )}
    </header>
  );
}
