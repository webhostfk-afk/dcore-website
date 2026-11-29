"use client";
import Link from "next/link";
import { EMAIL, PHONE, whatsapp } from "@/components/demo/demo-data";
import { useShop } from "@/components/shop/ShopProvider";
import ThemeToggle from "./ThemeToggle";

const ICONS = {
  call: "M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2z",
  chat: "M12 21a9 9 0 10-8-4.9L3 21l4.9-1A9 9 0 0012 21zM8 10h8M8 14h5",
  mail: "M3 6h18v12H3zM3 7l9 7 9-7",
  offers: "M4 9h16v4H4zM6 13v7h12v-7M12 9v11M12 9c-2 0-4-1-4-3s3-2 4 3c1-5 4-5 4-3s-2 3-4 3",
  compare: "M3 8h8M8 5l3 3-3 3M21 16h-8M16 13l-3 3 3 3",
};

function Icon({ d }: { d: string }) {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#01aef1" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="flex-none">
      <path d={d} />
    </svg>
  );
}

const item = "flex items-center gap-[6px] whitespace-nowrap hover:text-[#01aef1]";

// The slim bar above the header: contact on the left, shop shortcuts on the right.
export default function TopBar() {
  const { compare } = useShop();
  return (
    <div className="bg-[#04243a] night:bg-[#031523] text-[13px] leading-[20px] font-normal text-white">
      <div className="mx-auto flex w-full max-w-[1180px] items-center justify-between gap-[12px] px-[15px] py-[7px] max-[560px]:text-[12px]">
        <div className="flex gap-[20px] max-[560px]:gap-[12px]">
          <a href={`tel:${PHONE}`} aria-label={`Call ${PHONE}`} className={item}>
            <Icon d={ICONS.call} />
            <span className="max-[560px]:hidden">{PHONE}</span>
            <span className="min-[561px]:hidden">Call</span>
          </a>
          <a href={whatsapp("Hello, I need some information.")} target="_blank" rel="noopener noreferrer" className={item}>
            <Icon d={ICONS.chat} />
            <span className="max-[359px]:sr-only">WhatsApp</span>
          </a>
          <a href={`mailto:${EMAIL}`} className={`${item} max-[760px]:hidden`}>
            <Icon d={ICONS.mail} />
            {EMAIL}
          </a>
        </div>
        <div className="flex gap-[20px] max-[560px]:gap-[12px]">
          <ThemeToggle className="flex size-[22px] flex-none cursor-pointer items-center justify-center rounded-full bg-[#ffffff1a] text-[#01aef1] hover:bg-[#01aef1] hover:text-white [&>svg]:size-[15px]" />
          <Link href="/offers" className={item}>
            <Icon d={ICONS.offers} />
            Offers
          </Link>
          <Link href="/compare" className={item}>
            <Icon d={ICONS.compare} />
            Compare ({compare.length})
          </Link>
        </div>
      </div>
    </div>
  );
}
