"use client";
/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { useState } from "react";
import { home } from "@/data/home";
import { Search } from "@/components/layout/HeaderParts";
import { EMAIL, PHONE } from "./demo-data";
import { useQuote } from "./Quote";

const NAV = [
  { label: "Home", href: "/home-demo" },
  { label: "About", href: "/about-us" },
  { label: "Solutions", href: "#solutions" },
  { label: "Projects", href: "#projects" },
  { label: "Brands", href: "/brands" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
];
const top = "hover:text-[#01aef1]";
const link = "block px-[14px] py-[11px] text-[14px] leading-[20px] font-bold text-black hover:text-[#01aef1] max-[860px]:py-[8px]";

export default function DemoHeader() {
  const { items, open } = useQuote();
  const [menu, setMenu] = useState(false); // phone menu
  const [products, setProducts] = useState(false); // "Products" drop-down
  const l = home.logo;

  const quote = (
    <button type="button" onClick={open} className="flex h-[40px] flex-none cursor-pointer items-center gap-[8px] rounded-[8px] bg-[#01aef1] px-[18px] text-[13px] font-bold whitespace-nowrap text-white uppercase hover:bg-[#0189bc] max-[560px]:px-[10px] max-[560px]:text-[12px]">
      Get Quote
      <span className="flex h-[20px] min-w-[20px] items-center justify-center rounded-full bg-white px-[4px] text-[11px] leading-none text-[#0189bc]">{items.length}</span>
    </button>
  );

  return (
    <>
      <div className="bg-[#04243a] text-[13px] leading-[20px] font-normal text-[#ffffffcc]">
        <div className="mx-auto flex w-full max-w-[1280px] items-center justify-between gap-[12px] px-[15px] py-[7px]">
          <div className="flex gap-[20px]">
            <a href={`tel:${PHONE}`} className={top}>
              {PHONE}
            </a>
            <a href={`mailto:${EMAIL}`} className={`${top} max-[760px]:hidden`}>
              {EMAIL}
            </a>
          </div>
          <div className="flex gap-[20px]">
            <a href="#" data-popup={379} className={top}>
              Corporate Deal
            </a>
            <a href="#" data-popup={378} className={top}>
              Become a Dealer
            </a>
          </div>
        </div>
      </div>

      <header className="sticky top-0 z-[100] border-b border-[#0000001a] bg-white">
        <div className="mx-auto flex w-full max-w-[1280px] items-center gap-[30px] px-[15px] py-[10px] max-[860px]:flex-wrap max-[860px]:gap-x-[10px]">
          <Link href="/home-demo" className="flex-none">
            <img src={l.src} width={l.width} height={l.height} alt={l.alt} className="h-[50px] w-auto max-[560px]:h-[40px]" />
          </Link>
          <div className="min-w-0 flex-1 max-[860px]:order-last max-[860px]:basis-full">
            <Search />
          </div>
          <div className="ml-auto flex items-center gap-[10px]">
            {quote}
            <button type="button" aria-label="Menu" aria-expanded={menu} onClick={() => setMenu((v) => !v)} className="hidden size-[40px] cursor-pointer items-center justify-center rounded-[8px] border border-[#0000001f] text-[22px] leading-none max-[860px]:flex">
              ☰
            </button>
          </div>
        </div>

        <nav aria-label="Main" className={`relative border-t border-[#0000000f] max-[860px]:max-h-[calc(100dvh-170px)] max-[860px]:overflow-y-auto ${menu ? "" : "max-[860px]:hidden"}`}>
          <ul className="mx-auto flex w-full max-w-[1280px] items-center gap-[4px] px-[15px] max-[860px]:flex-col max-[860px]:items-stretch max-[860px]:py-[6px]">
            {NAV.slice(0, 3).map((n) => (
              <li key={n.label}>
                <Link href={n.href} onClick={() => setMenu(false)} className={link}>
                  {n.label}
                </Link>
              </li>
            ))}
            <li onMouseEnter={() => setProducts(true)} onMouseLeave={() => setProducts(false)}>
              <button type="button" aria-expanded={products} onClick={() => setProducts((v) => !v)} className={`block w-full cursor-pointer px-[14px] py-[11px] text-left text-[14px] leading-[20px] font-bold hover:text-[#01aef1] max-[860px]:py-[8px] ${products ? "text-[#01aef1]" : "text-black"}`}>
                Products ▾
              </button>
              {products && (
                <div className="absolute top-full left-0 z-[110] w-full max-[860px]:static">
                  <div className="mx-auto grid max-h-[65vh] w-full max-w-[1280px] grid-cols-4 gap-[18px] overflow-y-auto border border-[#0000001a] bg-white p-[20px] shadow-[0_24px_40px_-20px_rgba(0,0,0,0.35)] max-[860px]:grid-cols-2 max-[860px]:p-[12px] max-[860px]:shadow-none">
                    {home.menu.map((c) => (
                      <div key={c.href}>
                        <Link href={c.href} onClick={() => setMenu(false)} className="block text-[14px] leading-[22px] font-bold text-[#01aef1]">
                          {c.label}
                        </Link>
                        <ul className="max-[860px]:hidden">
                          {c.children?.slice(0, 5).map((s) => (
                            <li key={s.href}>
                              <Link href={s.href} className="block text-[13px] leading-[22px] font-normal text-[#000000b3] hover:text-[#01aef1]">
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
            </li>
            {NAV.slice(3).map((n) => (
              <li key={n.label}>
                <Link href={n.href} onClick={() => setMenu(false)} className={link}>
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </header>
    </>
  );
}
