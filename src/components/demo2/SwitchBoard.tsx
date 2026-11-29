"use client";
/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

export type Port = {
  title: string;
  href: string;
  icon: string;
  total: number;
  products: { id: string; name: string; href: string; image: string; price: string | null }[];
};

const TOUR = 3200; // the switch walks through its ports until the visitor takes over

const screw = "block size-[11px] rounded-full [background:var(--sw-screw)] shadow-[inset_0_0_2px_rgba(0,0,0,0.5)]";

export default function SwitchBoard({ ports }: { ports: Port[] }) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [cable, setCable] = useState("");
  const root = useRef<HTMLDivElement>(null);
  const screen = useRef<HTMLDivElement>(null);
  const chassis = useRef<HTMLDivElement>(null);
  const jacks = useRef<(HTMLSpanElement | null)[]>([]);
  const press = useRef({ touch: false, wasActive: false });
  const port = ports[active];

  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setTimeout(() => setActive((active + 1) % ports.length), TOUR);
    return () => clearTimeout(t);
  }, [active, paused, ports.length]);

  // The cable runs from the chosen port to the screen. A port below the first row is reached through the gap beside its column,
  // so that the cable never lies over another port.
  useEffect(() => {
    const draw = () => {
      const jack = jacks.current[active];
      if (!root.current || !screen.current || !chassis.current || !jack) return;
      const base = root.current.getBoundingClientRect();
      const j = jack.getBoundingClientRect();
      const s = screen.current.getBoundingClientRect();
      const top = chassis.current.getBoundingClientRect().top - base.top;
      const x = j.left + j.width / 2 - base.left;
      const y = j.top - base.top + 3;
      const endX = Math.min(Math.max(x, s.left - base.left + 60), s.right - base.left - 60);
      const endY = s.bottom - base.top;
      // the layout has 8, or on small screens 4, ports in a row: read it from the page
      const cell = jack.parentElement!;
      const list = cell.parentElement!.parentElement!;
      const c = cell.getBoundingClientRect();
      const l = list.getBoundingClientRect();
      const gap = getComputedStyle(list);
      let d = `M ${x} ${y}`;
      let fromX = x;
      if (c.top - l.top > 5) {
        const side = c.right > l.right - 5 ? -1 : 1;
        fromX = x + side * (c.width / 2 + parseFloat(gap.columnGap) / 2);
        const turn = c.top - base.top - parseFloat(gap.rowGap) / 2;
        const r = Math.min(8, parseFloat(gap.rowGap) / 2 + 2);
        d += ` L ${x} ${turn + r} Q ${x} ${turn} ${x + side * r} ${turn} L ${fromX - side * r} ${turn} Q ${fromX} ${turn} ${fromX} ${turn - r}`;
      }
      const rise = top + 4 - endY;
      d += ` L ${fromX} ${top + 4} C ${fromX} ${top + 4 - rise * 0.6}, ${endX} ${endY + rise * 0.6}, ${endX} ${endY}`;
      setCable(d);
    };
    draw();
    const watch = new ResizeObserver(draw);
    if (root.current) watch.observe(root.current);
    return () => watch.disconnect();
  }, [active, ports.length]);

  return (
    <div ref={root} className="relative" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} onFocus={() => setPaused(true)}>
      {/* the screen: what is connected to the chosen port */}
      <div ref={screen} className="relative z-[2] grid grid-cols-[300px_1fr] gap-[20px] rounded-[18px] border border-(--sw-screen-line) p-[20px] [background:var(--sw-screen)] [box-shadow:var(--sw-screen-shadow)] max-[860px]:grid-cols-1 max-[600px]:p-[12px]">
        <div key={`info-${active}`} className="dcore-fade flex flex-col justify-center">
          <span className="font-mono text-[12px] leading-[18px] tracking-[0.12em] text-(--sw-ok) uppercase">● Port {String(active + 1).padStart(2, "0")} connected</span>
          <h3 className="mt-[8px] text-[30px] leading-[38px] font-extrabold max-[600px]:text-[22px] max-[600px]:leading-[30px]">{port.title}</h3>
          <p className="text-[14px] leading-[22px] font-normal text-(--sw-text)">
            {port.total} {port.total === 1 ? "product" : "products"} in this category
          </p>
          <Link href={port.href} className="mt-[16px] flex h-[42px] w-fit items-center rounded-full bg-[#01aef1] px-[24px] text-[13px] font-bold text-white uppercase hover:bg-(--sw-title) hover:text-(--sw-btn-hover)">
            Browse all →
          </Link>
        </div>
        <ul key={`list-${active}`} className="dcore-fade grid grid-cols-3 gap-[12px] max-[600px]:gap-[6px]">
          {port.products.map((p) => (
            <li key={p.id} className="min-w-0">
              <Link href={p.href} className="group flex h-full flex-col rounded-[12px] border border-(--sw-card-line) bg-white p-[10px] text-center max-[600px]:p-[6px]">
                <img src={p.image} width={250} height={250} alt={p.name} className="mx-auto block aspect-square w-full max-w-[140px] object-contain transition-transform duration-300 group-hover:scale-108" />
                <span className="mt-[6px] line-clamp-2 h-[36px] text-[13px] leading-[18px] font-normal text-black max-[600px]:text-[11px]">{p.name}</span>
                <b className="mt-[4px] text-[15px] leading-[22px] font-bold text-[#0189bc] max-[600px]:text-[12px]">{p.price ?? "Call for Price"}</b>
              </Link>
            </li>
          ))}
        </ul>
      </div>

      {/* the switch */}
      <div ref={chassis} className="relative mt-[60px] flex rounded-[12px] border border-(--sw-chassis-line) [background:var(--sw-chassis)] [box-shadow:var(--sw-chassis-shadow)] max-[999px]:mt-[36px]">
        <div aria-hidden="true" className="flex w-[34px] flex-none flex-col items-center justify-between border-r border-(--sw-rail-line) py-[16px] max-[999px]:hidden">
          <span className={screw} />
          <span className={screw} />
        </div>
        <div className="min-w-0 flex-1 p-[14px] max-[600px]:p-[8px]">
          <div aria-hidden="true" className="mb-[18px] flex items-center justify-between font-mono text-[11px] leading-[16px] tracking-[0.14em] text-(--sw-muted) uppercase">
            <span>
              <b className="text-(--sw-title)">D CORE</b> · {ports.length}-port catalogue switch
            </span>
            <span className="flex items-center gap-[6px] max-[600px]:hidden">
              <i className="size-[7px] rounded-full bg-(--sw-led) shadow-[0_0_8px_var(--sw-led)]" /> Power
            </span>
          </div>
          <ul className="grid grid-cols-8 gap-x-[10px] gap-y-[18px] max-[999px]:grid-cols-4 max-[600px]:gap-x-[6px] max-[600px]:gap-y-[10px]">
            {ports.map((p, k) => {
              const on = k === active;
              return (
                <li key={p.href} className="min-w-0">
                  <Link
                    href={p.href}
                    onPointerEnter={(e) => e.pointerType === "mouse" && setActive(k)}
                    onPointerDown={(e) => (press.current = { touch: e.pointerType === "touch", wasActive: on })}
                    onFocus={() => setActive(k)}
                    // on a touch screen the first tap connects the port, the second one opens the category
                    onClick={(e) => {
                      if (press.current.touch && !press.current.wasActive) {
                        e.preventDefault();
                        setPaused(true);
                        setActive(k);
                      }
                    }}
                    className="relative flex h-full flex-col items-center"
                  >
                    <span aria-hidden="true" className="mb-[5px] flex w-full items-center justify-between px-[6px] font-mono text-[10px] leading-[12px] text-(--sw-muted)">
                      {String(k + 1).padStart(2, "0")}
                      <i className={`size-[6px] rounded-full ${on ? "animate-pulse bg-(--sw-led) shadow-[0_0_8px_var(--sw-led)]" : "bg-(--sw-led-off)"}`} />
                    </span>
                    {/* the socket, with the notch of a network jack on top */}
                    <span
                      ref={(el) => {
                        jacks.current[k] = el;
                      }}
                      className={`relative flex aspect-[5/4] w-full items-center justify-center rounded-[6px] [clip-path:polygon(0_10px,28%_10px,28%_0,72%_0,72%_10px,100%_10px,100%_100%,0_100%)] transition-colors duration-200 ${on ? "bg-[#01aef1]" : "bg-(--sw-jack-line)"}`}
                    >
                      {/* a second shape 2px inside the first one draws an even outline around the notch */}
                      <span className={`absolute inset-[2px] rounded-[4px] [clip-path:polygon(0_10px,28%_10px,28%_0,72%_0,72%_10px,100%_10px,100%_100%,0_100%)] ${on ? "bg-[#01aef1]" : "bg-(--sw-jack)"}`} />
                      <img src={p.icon} width={56} height={56} alt="" className={`relative mt-[6px] size-[58%] max-h-[52px] object-contain transition-transform duration-200 ${on ? "scale-115 invert" : "opacity-85 [filter:var(--sw-icon)]"}`} />
                    </span>
                    <span className={`mt-[6px] block text-center text-[12px] leading-[15px] font-bold max-[600px]:text-[10px] max-[600px]:leading-[13px] ${on ? "text-(--sw-active)" : "text-(--sw-label)"}`}>{p.title}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
        <div aria-hidden="true" className="flex w-[34px] flex-none flex-col items-center justify-between border-l border-(--sw-rail-line) py-[16px] max-[999px]:hidden">
          <span className={screw} />
          <span className={screw} />
        </div>
      </div>

      {/* the cable, with light running through it towards the screen */}
      {cable && (
        <svg aria-hidden="true" className="pointer-events-none absolute inset-0 z-[3] size-full overflow-visible">
          <path d={cable} fill="none" stroke="#01aef1" strokeOpacity="0.35" strokeWidth="9" strokeLinecap="round" className="max-[999px]:[stroke-width:5px]" />
          <path d={cable} fill="none" stroke="#01aef1" strokeWidth="3" strokeLinecap="round" className="max-[999px]:[stroke-width:2px]" />
          <path d={cable} fill="none" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" className="dcore-signal max-[999px]:[stroke-width:2px]" />
        </svg>
      )}
    </div>
  );
}
