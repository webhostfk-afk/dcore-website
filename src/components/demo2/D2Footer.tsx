/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { EMAIL, PHONE, SOLUTIONS, whatsapp } from "@/components/demo/demo-data";
import { QuoteButton } from "@/components/demo/Quote";
import NewsletterForm from "@/components/layout/NewsletterForm";
import { home } from "@/data/home";

// Footer of demo 2, built around two doors: "for business" (corporate) and "for shopping" (e-commerce). It is always dark: the
// "night:" classes apply to everything inside .d2-footer.
const wrap = "mx-auto w-full max-w-[1180px] px-[15px]";
const muted = "text-[#4a6278] night:text-[#ffffffa6]";
const card = "rounded-[16px] border border-[#d3e5f2] bg-white night:border-[#ffffff1f] night:bg-[#ffffff0a]";
const pill = "flex h-[44px] cursor-pointer items-center rounded-full px-[24px] text-[13px] font-bold uppercase transition-colors";

const ICONS = {
  genuine: "M12 3l8 3v6c0 5-4 8-8 9-4-1-8-4-8-9V6zM8.5 12l2.5 2.5 4.5-5",
  warranty: "M12 15a6 6 0 100-12 6 6 0 000 12zM8.5 14L7 21l5-3 5 3-1.5-7",
  delivery: "M3 6h11v10H3zM14 10h4l3 3v3h-7M7 19a2 2 0 100-4 2 2 0 000 4zM17 19a2 2 0 100-4 2 2 0 000 4z",
  support: "M4 14v-2a8 8 0 0116 0v2M4 14h3v5H5a1 1 0 01-1-1zM20 14h-3v5h2a1 1 0 001-1zM17 19c0 2-2 2-5 2",
  pin: "M12 21s7-6 7-12a7 7 0 00-14 0c0 6 7 12 7 12zM12 11a2 2 0 100-4 2 2 0 000 4z",
  phone: "M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2z",
};

function Icon({ d, size = 24 }: { d: string; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="flex-none">
      <path d={d} />
    </svg>
  );
}

// the same promises the shop already makes on its About page
const TRUST = [
  { icon: ICONS.genuine, title: "Genuine products", text: "Original equipment" },
  { icon: ICONS.warranty, title: "Warranty", text: "From manufacturer or supplier" },
  { icon: ICONS.delivery, title: "Delivery", text: "Dhaka and nationwide" },
  { icon: ICONS.support, title: "After-sales support", text: "Help when you need it" },
];

const SHOP = ["Networking", "Server & Storage", "FTTx Solution", "Fiber Optic Accessories", "UPS & IPS", "Components"];

const COLUMNS = [
  {
    title: "Company",
    links: [
      { label: "About Us", href: "/about-us" },
      { label: "Projects", href: "/home-demo-2#projects" },
      { label: "Brands", href: "/brands" },
      { label: "Blog", href: "/blog" },
      { label: "Contact Us", href: "/contact" },
    ],
  },
  { title: "Solutions", links: SOLUTIONS.map((s) => ({ label: s.title, href: s.href })) },
  { title: "Shop", links: home.menu.filter((m) => SHOP.includes(m.label)).map((m) => ({ label: m.label, href: m.href })) },
  {
    title: "Help",
    links: [
      { label: "PC Builder", href: "/pc-builder" },
      { label: "Compare Products", href: "/compare" },
      { label: "Refund & Return Policy", href: "/refund-and-return-policy" },
      { label: "Terms & Conditions", href: "/terms-and-conditions" },
      { label: "Privacy Policy", href: "/privacy-policy" },
    ],
  },
];

const OFFICES = [
  { title: "Corporate Office", text: "House# 11, Road# 3, Gulshan 1, Gudaraghat, Lake Par, Dhaka" },
  { title: "Registered Office", text: "GA-185/1, Mohakhali Wireless Gate, Banani, Dhaka-1213" },
];

const SOCIALS = [
  { name: "Facebook", href: "https://www.facebook.com/otech.technologies", d: "M14 21v-8h3l.5-3.5H14V7.500c0-1 .5-2 2-2h1.5v-3H15c-3 0-4.500 2-4.500 4.500v2.500H7.500V13h3v8" },
  { name: "Instagram", href: "https://www.instagram.com/otech.technologies/", d: "M7 3h10a4 4 0 014 4v10a4 4 0 01-4 4H7a4 4 0 01-4-4V7a4 4 0 014-4zM12 16a4 4 0 100-8 4 4 0 000 8zM17.5 6.5h.01" },
  { name: "Messenger", href: "https://www.m.me/otech.technologies", d: "M12 3c-5 0-9 3.700-9 8.500 0 2.500 1 4.500 3 6V21l3-1.600c1 .3 2 .4 3 .4 5 0 9-3.600 9-8.300S17 3 12 3zM7 14l3.500-4 2.5 2.5 4-2.500-3.5 4-2.500-2.500z" },
  { name: "WhatsApp", href: whatsapp("Hello, I need some information."), d: "M12 21a9 9 0 10-8-4.9L3 21l4.9-1A9 9 0 0012 21zM9 8c-1 4 3 8 7 7l.5-2-2.5-1-1 1c-1.500-.5-2.500-1.500-3-3l1-1-1-2.500z" },
];

export default function D2Footer() {
  return (
    <footer className="d2-footer relative bg-[linear-gradient(180deg,#f4faff,#e3f2fd)] text-left text-[#04243a] night:bg-[linear-gradient(180deg,#041d30,#02121f)] night:text-white">
      {/* the fibre line: light travels from both sides to the point where business and shopping meet */}
      <svg aria-hidden="true" className="absolute inset-x-0 top-0 z-[2] h-[4px] w-full">
        <line x1="0" y1="2" x2="50%" y2="2" stroke="#01aef1" strokeWidth="4" />
        <line x1="100%" y1="2" x2="50%" y2="2" stroke="#01aef1" strokeWidth="4" />
        <line x1="0" y1="2" x2="50%" y2="2" stroke="#ffffff" strokeWidth="2" className="dcore-signal" />
        <line x1="100%" y1="2" x2="50%" y2="2" stroke="#ffffff" strokeWidth="2" className="dcore-signal" />
      </svg>

      {/* two doors */}
      <div className="relative grid grid-cols-2 text-white max-[760px]:grid-cols-1">
        <div className="flex justify-end bg-[#04243a] bg-[radial-gradient(circle_at_20%_0%,#0a4a70,transparent_60%)] px-[15px] py-[48px] night:bg-[#0a2c45]">
          <div className="w-full max-w-[575px] pr-[40px] max-[760px]:max-w-none max-[760px]:pr-0">
            <span className="text-[12px] font-bold tracking-[0.16em] text-[#01aef1] uppercase">For Business</span>
            <h2 className="mt-[6px] text-[30px] leading-[38px] font-extrabold max-[560px]:text-[23px] max-[560px]:leading-[31px]">Planning a project?</h2>
            <p className="mt-[6px] text-[14px] leading-[23px] font-normal text-[#ffffffbf]">Networks, server rooms and power backup for ISPs, offices and institutions.</p>
            <div className="mt-[20px] flex flex-wrap gap-[10px]">
              <QuoteButton className={`${pill} bg-[#01aef1] text-white hover:bg-[#0189bc]`}>Get a Quote</QuoteButton>
              <a href="#" data-popup={378} className={`${pill} border border-[#ffffff80] hover:bg-white hover:text-[#04243a]`}>
                Become a Dealer
              </a>
            </div>
          </div>
        </div>
        <div className="flex bg-[#0189bc] bg-[radial-gradient(circle_at_80%_100%,#01aef1,transparent_65%)] px-[15px] py-[48px]">
          <div className="w-full max-w-[575px] pl-[40px] max-[760px]:max-w-none max-[760px]:pl-0">
            <span className="text-[12px] font-bold tracking-[0.16em] text-[#d5f2ff] uppercase">For Shopping</span>
            <h2 className="mt-[6px] text-[30px] leading-[38px] font-extrabold max-[560px]:text-[23px] max-[560px]:leading-[31px]">Looking for a product?</h2>
            <p className="mt-[6px] text-[14px] leading-[23px] font-normal text-white">Check prices, compare models and ask for one quotation for all of them.</p>
            <div className="mt-[20px] flex flex-wrap gap-[10px]">
              <Link href="/home-demo-2#products" className={`${pill} bg-white text-[#04243a] hover:bg-[#04243a] hover:text-white`}>
                Browse Products
              </Link>
              <a href={whatsapp("Hello, I am looking for a product.")} target="_blank" rel="noopener noreferrer" className={`${pill} border border-white hover:bg-white hover:text-[#04243a]`}>
                WhatsApp Us
              </a>
            </div>
          </div>
        </div>
        {/* the joint of the two sides */}
        <span aria-hidden="true" className="absolute top-1/2 left-1/2 flex size-[62px] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-[5px] border-[#01aef1] bg-white text-[#04243a] shadow-[0_0_0_9px_#ffffff26,0_0_40px_#01aef1] max-[760px]:size-[46px] max-[760px]:border-4">
          <Icon d="M9 3v5M15 3v5M7 8h10v4a5 5 0 01-10 0zM12 17v4" />
        </span>
      </div>

      <div className={wrap}>
        {/* trust strip */}
        <ul className={`${card} mt-[34px] grid grid-cols-4 gap-y-[18px] py-[20px] max-[900px]:grid-cols-2 max-[480px]:grid-cols-1`}>
          {TRUST.map((t) => (
            <li key={t.title} className="flex items-center gap-[12px] px-[20px]">
              <span className="flex size-[46px] flex-none items-center justify-center rounded-[12px] bg-[#e5f6fe] text-[#0189bc] night:bg-[#01aef126] night:text-[#4fd0ff]">
                <Icon d={t.icon} />
              </span>
              <span>
                <b className="block text-[14px] leading-[20px] font-bold">{t.title}</b>
                <span className={`block text-[12px] leading-[18px] font-normal ${muted}`}>{t.text}</span>
              </span>
            </li>
          ))}
        </ul>

        {/* company and link columns */}
        <div className="mt-[42px] grid grid-cols-[1.7fr_repeat(4,1fr)] gap-[30px] max-[1000px]:grid-cols-4 max-[640px]:grid-cols-2 max-[640px]:gap-[22px]">
          <div className="max-[1000px]:col-span-full">
            <img src="/image/logo/dcore-dark.png" width={612} height={236} alt="D CORE Solutions" className="h-[62px] w-auto night:hidden" />
            <img src="/image/logo/dcore-light.png" width={612} height={236} alt="D CORE Solutions" className="hidden h-[62px] w-auto night:block" />
            <p className={`mt-[14px] max-w-[340px] text-[14px] leading-[24px] font-normal ${muted}`}>
              Bangladesh&apos;s trusted source for networking, server, fiber optic and power equipment, with real after-sales support.
            </p>
            <ul className="mt-[18px] flex gap-[10px]">
              {SOCIALS.map((s) => (
                <li key={s.name}>
                  <a href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.name} title={s.name} className="flex size-[40px] items-center justify-center rounded-full border border-[#b9d3e6] bg-white text-[#04243a] transition-all hover:-translate-y-[3px] hover:border-[#01aef1] hover:bg-[#01aef1] hover:text-white night:border-[#ffffff26] night:bg-[#ffffff0f] night:text-white night:hover:bg-[#01aef1]">
                    <Icon d={s.d} size={19} />
                  </a>
                </li>
              ))}
            </ul>
          </div>
          {COLUMNS.map((c) => (
            <nav key={c.title} aria-label={c.title}>
              <h3 className="relative mb-[14px] pb-[10px] text-[13px] leading-[18px] font-bold tracking-[0.12em] uppercase after:absolute after:bottom-0 after:left-0 after:h-[3px] after:w-[28px] after:rounded-full after:bg-[#01aef1]">{c.title}</h3>
              <ul>
                {c.links.map((l) => (
                  <li key={l.label}>
                    <Link href={l.href} className={`block py-[4px] text-[14px] leading-[22px] font-normal transition-transform hover:translate-x-[4px] hover:text-[#01aef1] ${muted} night:hover:text-[#4fd0ff]`}>
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        {/* offices and hotline */}
        <div className="mt-[36px] grid grid-cols-3 gap-[16px] max-[860px]:grid-cols-1">
          {OFFICES.map((o) => (
            <div key={o.title} className={`${card} flex gap-[12px] p-[18px]`}>
              <span className="text-[#01aef1]">
                <Icon d={ICONS.pin} />
              </span>
              <div>
                <b className="block text-[14px] leading-[20px] font-bold">{o.title}</b>
                <span className={`mt-[4px] block text-[13px] leading-[21px] font-normal ${muted}`}>{o.text}</span>
                <a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(o.text)}`} target="_blank" rel="noopener noreferrer" className="mt-[6px] inline-block text-[12px] font-bold text-[#0189bc] uppercase hover:underline night:text-[#4fd0ff]">
                  View on map →
                </a>
              </div>
            </div>
          ))}
          <div className="flex gap-[12px] rounded-[16px] border border-[#a9dcf6] bg-[linear-gradient(135deg,#dcf2fd,#f4fbff)] p-[18px] night:border-[#01aef155] night:bg-none night:bg-[#0a3452]">
            <span className="flex size-[40px] flex-none items-center justify-center rounded-full bg-[#01aef1] text-white">
              <Icon d={ICONS.phone} size={20} />
            </span>
            <div className="min-w-0">
              <span className={`block text-[12px] leading-[18px] font-bold tracking-[0.12em] uppercase ${muted}`}>Hotline</span>
              <a href={`tel:${PHONE}`} className="block text-[21px] leading-[30px] font-extrabold hover:text-[#01aef1]">
                {PHONE}
              </a>
              <a href="tel:+8809678800672" className="block text-[14px] leading-[22px] font-bold hover:text-[#01aef1]">
                +8809678800672
              </a>
              <a href={`mailto:${EMAIL}`} className={`block text-[13px] leading-[22px] font-normal hover:text-[#01aef1] ${muted} night:hover:text-[#01aef1]`}>
                {EMAIL}
              </a>
            </div>
          </div>
        </div>

        {/* newsletter: the shared form, drawn for a dark background */}
        <div className="mt-[16px] grid grid-cols-2 items-center gap-[20px] rounded-[16px] border border-[#a9dcf6] bg-[linear-gradient(135deg,#dcf2fd,#f4fbff)] p-[22px] night:border-[#ffffff1f] night:bg-none night:bg-[#ffffff0a] max-[760px]:grid-cols-1">
          <div>
            <b className="block text-[18px] leading-[26px] font-bold">Stay updated</b>
            <span className={`block text-[13px] leading-[21px] font-normal ${muted}`}>New arrivals, offers and price changes in your inbox.</span>
          </div>
          <NewsletterForm />
        </div>

        {/* bottom bar; the space on the right is for the chat button */}
        <div className={`mt-[30px] flex flex-wrap items-center justify-between gap-[12px] border-t border-[#c5dcec] py-[22px] pr-[70px] text-[13px] leading-[22px] night:border-[#ffffff1f] ${muted}`}>
          <span>© 2026 D CORE Solutions. All rights reserved.</span>
          <a href="#top" className="font-bold hover:text-[#01aef1]">
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
