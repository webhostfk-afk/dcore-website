"use client";
/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { useState } from "react";
import type { Product, ProductSection } from "@/types/home";
import { whatsapp } from "./demo-data";
import { useQuote } from "./Quote";

function Card({ p }: { p: Product }) {
  const { items, add } = useQuote();
  const added = items.some((i) => i.id === p.id);
  const price = p.requestPrice ? null : p.price;
  return (
    <div className="flex flex-col rounded-[12px] border border-[#0000001a] night:border-[#ffffff1f] bg-white night:bg-[#0b2e48] p-[10px] transition-shadow hover:shadow-[0_14px_28px_-14px_rgba(1,174,241,0.6)]">
      <Link href={p.href} className="block">
        {p.image && <img src={p.image.src} width={250} height={250} alt={p.name} loading="lazy" className="block aspect-square w-full object-contain night:rounded-[8px] night:bg-white" />}
      </Link>
      <Link href={p.href} className="mt-[8px] line-clamp-2 h-[40px] text-center text-[14px] leading-[20px] font-normal text-black night:text-white hover:text-[#01aef1] night:hover:text-[#01aef1]">
        {p.name}
      </Link>
      <div className="my-[8px] flex h-[22px] items-center justify-center gap-[7px] leading-[22px]">
        <b className="text-[17px] font-bold text-[#01aef1]">{price ?? "Call for Price"}</b>
        {price && p.oldPrice && <s className="text-[12px] text-[#00000080] night:text-[#ffffff80]">{p.oldPrice}</s>}
      </div>
      <button
        type="button"
        onClick={() => add({ id: p.id, name: p.name, image: p.image?.src ?? "", price })}
        disabled={added}
        className="h-[36px] cursor-pointer rounded-[8px] bg-[#01aef1] text-[12px] font-bold text-white uppercase hover:bg-[#0189bc] disabled:cursor-default disabled:bg-[#04243a] night:disabled:bg-[#ffffff26]"
      >
        {added ? "✓ In Quote List" : "Add to Quote"}
      </button>
      <a href={whatsapp(`I want to know about: ${p.name}`)} target="_blank" rel="noopener noreferrer" className="mt-[6px] flex h-[34px] items-center justify-center rounded-[8px] border border-[#01aef1] text-[12px] font-bold text-[#0189bc] night:text-[#4fd0ff] uppercase hover:bg-[#f0fafe] night:hover:bg-[#ffffff14]">
        WhatsApp
      </a>
    </div>
  );
}

// The product rows of the old home page, folded into one block with a tab per group.
export default function DemoProducts({ sections }: { sections: ProductSection[] }) {
  const [tab, setTab] = useState(0);
  const s = sections[tab];
  return (
    <div>
      <div className="mb-[20px] flex flex-wrap justify-center gap-[8px]">
        {sections.map((x, i) => (
          <button
            key={x.moduleId}
            type="button"
            aria-pressed={i === tab}
            onClick={() => setTab(i)}
            className={`cursor-pointer rounded-full border px-[18px] py-[7px] text-[13px] leading-[20px] font-bold ${i === tab ? "border-[#01aef1] bg-[#01aef1] text-white" : "border-[#0000001f] night:border-[#ffffff1f] bg-white night:bg-[#0b2e48] text-black night:text-white hover:border-[#01aef1]"}`}
          >
            {x.title}
          </button>
        ))}
      </div>
      <div className="grid grid-cols-5 gap-[14px] max-[1100px]:grid-cols-4 max-[860px]:grid-cols-3 max-[600px]:grid-cols-2 max-[600px]:gap-[8px]">
        {s.products.slice(0, 10).map((p) => (
          <Card key={p.id} p={p} />
        ))}
      </div>
      <div className="mt-[22px] text-center">
        <Link href={s.seeAll} className="inline-flex h-[42px] items-center rounded-[8px] border border-[#01aef1] bg-white night:bg-[#0b2e48] px-[26px] text-[13px] font-bold text-[#0189bc] night:text-[#4fd0ff] uppercase hover:bg-[#01aef1] night:hover:bg-[#01aef1] hover:text-white night:hover:text-white">
          See all {s.title}
        </Link>
      </div>
    </div>
  );
}
