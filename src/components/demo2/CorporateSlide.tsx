/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { SOLUTIONS } from "@/components/demo/demo-data";
import { QuoteButton } from "@/components/demo/Quote";
import type { CompanySlide } from "./slides";

// The corners of the diagram (percent of its box), in the order of SOLUTIONS.
const SPOTS = [
  { x: 21, y: 17 },
  { x: 79, y: 17 },
  { x: 21, y: 83 },
  { x: 79, y: 83 },
];

const PROMISES = ["Design", "Supply", "Installation", "Support"];

// D CORE in the middle, connected to everything it delivers; light travels from the centre along every link.
function Diagram() {
  return (
    <div className="relative mx-auto aspect-[10/9] w-full max-w-[min(540px,calc((100dvh-250px)*1.11))] min-w-[420px] max-[960px]:min-w-0">
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true" className="absolute inset-0 size-full">
        {[24, 38].map((r) => (
          <ellipse key={r} cx="50" cy="50" rx={r} ry={r} fill="none" stroke="#ffffff" strokeOpacity="0.1" strokeDasharray="1 2" vectorEffect="non-scaling-stroke" />
        ))}
        {SPOTS.map((p) => {
          // a link with one bend: across from the centre, then up or down to the card
          const d = `M50 50 H${p.x} V${p.y}`;
          return (
            <g key={d} fill="none">
              <path d={d} stroke="#01aef1" strokeOpacity="0.45" strokeWidth="2" vectorEffect="non-scaling-stroke" />
              <path d={d} stroke="#ffffff" strokeWidth="2.5" strokeLinecap="round" vectorEffect="non-scaling-stroke" className="dcore-signal" />
            </g>
          );
        })}
      </svg>
      {/* the core */}
      <div className="absolute top-1/2 left-1/2 flex aspect-square w-[28%] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-[#01aef1] bg-[#06304c] p-[4%] shadow-[0_0_0_10px_#01aef11f,0_0_60px_-6px_#01aef1]">
        <img src="/image/logo/dcore-light.png" width={612} height={236} alt="D CORE Solutions" className="h-auto w-full" />
      </div>
      {SOLUTIONS.map((s, i) => (
        <Link
          key={s.title}
          href={s.href}
          style={{ left: `${SPOTS[i].x}%`, top: `${SPOTS[i].y}%` }}
          className="group absolute flex w-[38%] -translate-x-1/2 -translate-y-1/2 flex-col items-center rounded-[14px] border border-[#ffffff29] bg-[#0d3d5c] px-[10px] py-[14px] text-center shadow-[0_18px_30px_-18px_#000000] transition-colors hover:border-[#01aef1] hover:bg-[#01aef1]"
        >
          <span className="flex size-[40px] items-center justify-center rounded-[10px] bg-[#01aef126] text-[#4fd0ff] group-hover:bg-white group-hover:text-[#0189bc]">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d={s.icon} />
            </svg>
          </span>
          <b className="mt-[8px] text-[13px] leading-[18px] font-bold text-white">{s.title}</b>
        </Link>
      ))}
    </div>
  );
}

// The first slide of demo 2: who the company is, instead of a single product.
export default function CorporateSlide({ s, on }: { s: CompanySlide; on: boolean }) {
  return (
    <div inert={!on} className={`col-start-1 row-start-1 mx-auto grid w-full max-w-[1180px] grid-cols-[1.05fr_1fr] items-center gap-[40px] px-[15px] pt-[34px] pb-[100px] text-white max-[960px]:grid-cols-1 max-[860px]:content-start max-[860px]:pb-[80px] ${on ? "" : "invisible"}`}>
      <div className={`min-w-0 transition-all duration-700 max-[960px]:text-center ${on ? "translate-y-0 opacity-100" : "translate-y-[30px] opacity-0"}`}>
        <span className="inline-flex items-center gap-[10px] text-[12px] leading-[20px] font-bold tracking-[0.18em] text-[#4fd0ff] uppercase">
          <i className="h-[2px] w-[34px] bg-[#01aef1]" />
          {s.subtitle}
        </span>
        <h2 className="mt-[14px] text-[52px] leading-[1.12] font-extrabold max-[1200px]:text-[42px] max-[560px]:text-[31px]">
          {s.title} <span className="text-[#01aef1]">{s.accent}</span>
        </h2>
        <p className="mt-[16px] max-w-[520px] text-[16px] leading-[27px] font-normal text-[#ffffffbf] max-[960px]:mx-auto">{s.text}</p>
        <ul className="mt-[18px] flex flex-wrap gap-x-[20px] gap-y-[6px] text-[14px] leading-[22px] font-bold max-[960px]:justify-center">
          {PROMISES.map((p) => (
            <li key={p} className="flex items-center gap-[7px]">
              <span className="flex size-[18px] items-center justify-center rounded-full bg-[#01aef1] text-[11px] leading-none">✓</span>
              {p}
            </li>
          ))}
        </ul>
        <div className="mt-[24px] flex flex-wrap gap-[12px] max-[960px]:justify-center">
          <QuoteButton className="h-[48px] rounded-full bg-[#01aef1] px-[30px] text-[13px] font-bold text-white uppercase hover:bg-[#0189bc]">Get a Quote</QuoteButton>
          <Link href={s.href} className="flex h-[48px] items-center rounded-full border border-[#ffffff80] px-[30px] text-[13px] font-bold uppercase hover:bg-white hover:text-[#04243a]">
            Our Solutions
          </Link>
        </div>
        <div className="mt-[26px] flex flex-wrap items-center gap-[12px] border-t border-[#ffffff1f] pt-[18px] max-[960px]:justify-center">
          <span className="text-[12px] leading-[18px] font-bold tracking-[0.1em] text-[#ffffff99] uppercase">Brands we supply</span>
          {s.logos.map((b) => (
            <span key={b.src} className="flex h-[38px] items-center rounded-[8px] bg-white px-[10px]">
              <img src={b.src} alt={b.alt} className="h-[30px] w-auto" />
            </span>
          ))}
        </div>
      </div>
      <div className={`min-w-0 transition-all delay-100 duration-700 max-[960px]:hidden ${on ? "scale-100 opacity-100" : "scale-90 opacity-0"}`}>
        <Diagram />
      </div>
    </div>
  );
}
