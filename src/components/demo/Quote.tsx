"use client";
/* eslint-disable @next/next/no-img-element */
import { createContext, useContext, useEffect, useState, useSyncExternalStore } from "react";
import { createPersistentStore } from "@/lib/persist";
import { whatsapp } from "./demo-data";

// The "Quote List" of the demo: it takes the place of the cart while sales are off. Nothing is sent anywhere yet.
export type QuoteItem = { id: string; name: string; image: string; price: string | null; qty: number };

const store = createPersistentStore<QuoteItem[]>("dcore-demo-quote", []);

type Ctx = { items: QuoteItem[]; add: (p: Omit<QuoteItem, "qty">) => void; remove: (id: string) => void; setQty: (id: string, qty: number) => void; open: () => void };
const Quote = createContext<Ctx | null>(null);
export const useQuote = () => {
  const c = useContext(Quote);
  if (!c) throw new Error("useQuote must be used inside <QuoteProvider>");
  return c;
};

const FIELDS = [
  { name: "name", label: "Your name", type: "text", required: true },
  { name: "phone", label: "Phone", type: "tel", required: true },
  { name: "company", label: "Company (optional)", type: "text", required: false },
];
const input = "block w-full rounded-[8px] border border-[#0000001f] bg-white px-[12px] text-[14px] leading-[20px] outline-none focus:border-[#01aef1]";

function Drawer({ items, onClose }: { items: QuoteItem[]; onClose: () => void }) {
  const [sent, setSent] = useState(false);
  const setQty = (id: string, qty: number) => store.set(items.map((i) => (i.id === id ? { ...i, qty: Math.max(1, qty) } : i)));
  const remove = (id: string) => store.set(items.filter((i) => i.id !== id));
  const message = `I need a quotation for:\n${items.map((i) => `- ${i.name} x ${i.qty}`).join("\n")}`;

  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const esc = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", esc);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", esc);
    };
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-[99999] flex justify-end bg-black/50" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div role="dialog" aria-modal="true" aria-label="Request a quotation" className="flex h-full w-[440px] max-w-full flex-col bg-white text-left text-[#000000]">
        <div className="flex flex-none items-center justify-between bg-[#04243a] px-[20px] py-[14px] text-white">
          <span className="text-[17px] leading-[24px] font-bold">Request a Quotation</span>
          <button type="button" aria-label="Close" onClick={onClose} className="cursor-pointer text-[26px] leading-[26px]">
            ×
          </button>
        </div>
        <div className="min-h-0 flex-1 overflow-y-auto p-[20px]">
          {items.length === 0 ? (
            <p className="mb-[16px] rounded-[8px] bg-[#f0fafe] p-[14px] text-[14px] leading-[22px]">Your quote list is empty. Add products, or just tell us about your project below.</p>
          ) : (
            <ul className="mb-[18px]">
              {items.map((i) => (
                <li key={i.id} className="flex items-center gap-[12px] border-b border-[#0000001a] py-[10px]">
                  <img src={i.image} width={56} height={56} alt="" className="size-[56px] flex-none object-contain" />
                  <span className="min-w-0 flex-1">
                    <span className="line-clamp-2 text-[13px] leading-[18px] font-semibold">{i.name}</span>
                    <span className="text-[13px] leading-[20px] font-bold text-[#01aef1]">{i.price ?? "Call for Price"}</span>
                  </span>
                  <input type="number" min={1} value={i.qty} onChange={(e) => setQty(i.id, Number(e.target.value))} aria-label={`Quantity of ${i.name}`} className={`${input} h-[34px] !w-[60px] flex-none`} />
                  <button type="button" aria-label={`Remove ${i.name}`} onClick={() => remove(i.id)} className="flex-none cursor-pointer text-[20px] text-[#00000080] hover:text-black">
                    ×
                  </button>
                </li>
              ))}
            </ul>
          )}
          {sent ? (
            <p className="rounded-[8px] border border-[#01aef155] bg-[#e3f5fd] p-[14px] text-[14px] leading-[22px]">Demo only: the form works, but nothing was sent. Delivery to the sales team will be connected in the next step.</p>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setSent(true);
              }}
              className="flex flex-col gap-[10px]"
            >
              {FIELDS.map((f) => (
                <input key={f.name} name={f.name} type={f.type} required={f.required} placeholder={f.label} aria-label={f.label} className={`${input} h-[42px]`} />
              ))}
              <textarea name="message" rows={3} placeholder="Tell us about your requirement" aria-label="Requirement" className={`${input} py-[10px]`} />
              <button type="submit" className="h-[44px] cursor-pointer rounded-[8px] bg-[#01aef1] text-[14px] font-bold text-white uppercase hover:bg-[#0189bc]">
                Send Request
              </button>
              <a href={whatsapp(items.length ? message : "I need a quotation.")} target="_blank" rel="noopener noreferrer" className="flex h-[44px] items-center justify-center rounded-[8px] border border-[#1da851] text-[14px] font-bold text-[#168a41] uppercase hover:bg-[#1da851] hover:text-white">
                Send on WhatsApp
              </a>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

export function QuoteProvider({ children }: { children: React.ReactNode }) {
  const items = useSyncExternalStore(store.subscribe, store.getSnapshot, store.getServerSnapshot);
  const [shown, setShown] = useState(false);
  const add: Ctx["add"] = (p) => {
    const list = store.getSnapshot();
    if (!list.some((i) => i.id === p.id)) store.set([...list, { ...p, qty: 1 }]);
  };
  const remove: Ctx["remove"] = (id) => store.set(store.getSnapshot().filter((i) => i.id !== id));
  const setQty: Ctx["setQty"] = (id, qty) => store.set(store.getSnapshot().map((i) => (i.id === id ? { ...i, qty: Math.max(1, qty) } : i)));
  return (
    <Quote.Provider value={{ items, add, remove, setQty, open: () => setShown(true) }}>
      {children}
      {shown && <Drawer items={items} onClose={() => setShown(false)} />}
    </Quote.Provider>
  );
}

export function QuoteButton({ className, children }: { className: string; children: React.ReactNode }) {
  const { open } = useQuote();
  return (
    <button type="button" onClick={open} className={`cursor-pointer ${className}`}>
      {children}
    </button>
  );
}
