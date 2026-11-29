/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import BrandCarousel from "@/components/home/BrandCarousel";
import { CategoryGrid } from "@/components/home/CategoryBlocks";
import HeroSlider from "@/components/home/HeroSlider";
import { home } from "@/data/home";
import { allPosts } from "@/lib/blog";
import { CLIENTS, INDUSTRIES, PHONE, PROJECTS, SERVICES, SOLUTIONS, STATS, STEPS } from "./demo-data";
import DemoProducts from "./DemoProducts";
import { QuoteButton } from "./Quote";

const wrap = "mx-auto w-full max-w-[1280px] px-[15px]";
const navy = "bg-[#04243a] night:bg-[#031523] text-white";
const primary = "inline-flex h-[46px] items-center rounded-[8px] bg-[#01aef1] px-[28px] text-[14px] font-bold text-white uppercase hover:bg-[#0189bc]";

function Heading({ kicker, title, text, light = false, sample = false }: { kicker: string; title: string; text?: string; light?: boolean; sample?: boolean }) {
  return (
    <div className="mx-auto mb-[34px] max-w-[640px] text-center">
      <span className="text-[12px] leading-[20px] font-bold tracking-[0.14em] text-[#01aef1] uppercase">{kicker}</span>
      <h2 className={`mt-[4px] text-[32px] leading-[40px] font-extrabold max-[560px]:text-[24px] max-[560px]:leading-[32px] ${light ? "text-white" : "text-black night:text-white"}`}>{title}</h2>
      {text && <p className={`mt-[8px] text-[15px] leading-[25px] font-normal ${light ? "text-[#ffffffb3]" : "text-[#000000a6] night:text-[#ffffffa6]"}`}>{text}</p>}
      {sample && <span className="mt-[10px] inline-block rounded-full border border-dashed border-[#e08a00] bg-[#fff6e5] night:bg-[#33270a] px-[12px] text-[12px] leading-[22px] font-bold text-[#9a5f00] night:text-[#ffc861]">Sample data</span>}
    </div>
  );
}

// `hero` replaces the first section, so that another demo can use its own slider above the same page.
export default function DemoHome({ hero, categories }: { hero?: React.ReactNode; categories?: React.ReactNode }) {
  const posts = allPosts().slice(0, 3);
  return (
    <main className="text-left text-[#000000] night:text-white">
      {/* 1. hero: the company on the left, the shop banners on the right */}
      {hero ?? (
        <section className={`${navy} bg-[radial-gradient(circle_at_80%_20%,#0a5a85,transparent_55%)]`}>
          <div className={`${wrap} grid grid-cols-[5fr_6fr] items-center gap-[44px] py-[64px] max-[960px]:grid-cols-1 max-[960px]:py-[36px]`}>
            <div>
              <span className="text-[12px] font-bold tracking-[0.14em] text-[#01aef1] uppercase">D CORE Solutions</span>
              <h1 className="mt-[10px] text-[46px] leading-[54px] font-extrabold max-[560px]:text-[30px] max-[560px]:leading-[38px]">Complete IT &amp; Network Solutions for Your Business</h1>
              <p className="mt-[16px] text-[16px] leading-[28px] font-normal text-[#ffffffbf]">We design, supply and support networks for ISPs, offices and data centers, with genuine equipment from trusted brands.</p>
              <div className="mt-[28px] flex flex-wrap gap-[12px]">
                <QuoteButton className={primary}>Get a Quote</QuoteButton>
                <a href="#products" className="inline-flex h-[46px] items-center rounded-[8px] border border-[#ffffff80] px-[28px] text-[14px] font-bold uppercase hover:bg-white hover:text-[#04243a]">
                  Browse Products
                </a>
              </div>
            </div>
            <div className="min-w-0 overflow-hidden rounded-[14px] shadow-[0_30px_60px_-25px_rgba(0,0,0,0.7)]">
              <HeroSlider slides={home.sliderLeft} delay={2.5} width={810} height={401} />
            </div>
          </div>
        </section>
      )}

      {/* 2. trust strip */}
      <section className="border-b border-[#0000001a] night:border-[#ffffff1f] bg-white night:bg-[#082438]">
        <div className={`${wrap} grid grid-cols-4 py-[26px] text-center max-[760px]:grid-cols-2 max-[760px]:gap-y-[18px]`}>
          {STATS.map((s) => (
            <div key={s.label}>
              <b className="block text-[32px] leading-[40px] font-extrabold text-[#01aef1]">{s.value}</b>
              <span className="text-[14px] leading-[22px] font-normal text-[#000000a6] night:text-[#ffffffa6]">{s.label}</span>
            </div>
          ))}
        </div>
        <p className="pb-[10px] text-center text-[12px] font-bold text-[#9a5f00] night:text-[#ffc861]">Sample figures</p>
      </section>

      {/* 3. solutions and services */}
      <section id="solutions" className="scroll-mt-[150px] py-[60px]">
        <div className={wrap}>
          <Heading kicker="What we do" title="Our Solutions" text="Tell us the problem. We bring the design, the equipment and the people." />
          <div className="grid grid-cols-4 gap-[18px] max-[1000px]:grid-cols-2 max-[560px]:grid-cols-1">
            {SOLUTIONS.map((s) => (
              <Link key={s.title} href={s.href} className="group flex flex-col rounded-[14px] border border-[#0000001a] night:border-[#ffffff1f] bg-white night:bg-[#0b2e48] p-[24px] transition-all hover:-translate-y-[4px] hover:border-[#01aef1] hover:shadow-[0_18px_32px_-18px_rgba(1,174,241,0.7)]">
                <span className="flex size-[54px] items-center justify-center rounded-[14px] bg-[#f0fafe] night:bg-[#061c2e] text-[#01aef1] group-hover:bg-[#01aef1] group-hover:text-white">
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d={s.icon} />
                  </svg>
                </span>
                <b className="mt-[16px] text-[18px] leading-[26px] font-bold">{s.title}</b>
                <span className="mt-[8px] flex-1 text-[14px] leading-[23px] font-normal text-[#000000a6] night:text-[#ffffffa6]">{s.text}</span>
                <span className="mt-[14px] text-[13px] font-bold text-[#01aef1] uppercase">Explore →</span>
              </Link>
            ))}
          </div>
          <ul className="mt-[26px] flex flex-wrap justify-center gap-[10px]">
            {SERVICES.map((s) => (
              <li key={s} className="rounded-full border border-[#01aef155] bg-white night:bg-[#0b2e48] px-[16px] py-[5px] text-[13px] leading-[22px] font-bold">
                ✓ {s}
              </li>
            ))}
          </ul>
          <p className="mt-[8px] text-center text-[12px] font-bold text-[#9a5f00] night:text-[#ffc861]">Sample service list</p>
        </div>
      </section>

      {/* 4. catalogue */}
      <section id="products" className={`scroll-mt-[150px] bg-white night:bg-[#082438] ${categories ? "pb-[60px]" : "py-[60px]"}`}>
        {categories}
        <div className={wrap}>
          {!categories && (
            <>
              <Heading kicker="Product catalogue" title="Shop by Category" text="Check prices, pick what you need and ask for one quotation for everything." />
              <CategoryGrid items={home.categories} />
            </>
          )}
          <div className="mt-[44px]">
            <h3 className="mb-[16px] text-center text-[24px] leading-[32px] font-extrabold">Featured Products</h3>
            <DemoProducts sections={home.productSections} />
          </div>
        </div>
      </section>

      {/* 5. industries and process */}
      <section className={`${navy} py-[60px]`}>
        <div className={wrap}>
          <Heading light sample kicker="Who we serve" title="Industries We Serve" />
          <ul className="grid grid-cols-4 gap-[12px] max-[860px]:grid-cols-2">
            {INDUSTRIES.map((i) => (
              <li key={i} className="rounded-[10px] border border-[#ffffff26] bg-[#ffffff0d] px-[14px] py-[18px] text-center text-[15px] leading-[22px] font-bold">
                {i}
              </li>
            ))}
          </ul>
          <h3 className="mt-[50px] mb-[24px] text-center text-[24px] leading-[32px] font-extrabold">How We Work</h3>
          <ol className="grid grid-cols-5 gap-[14px] max-[1000px]:grid-cols-2 max-[560px]:grid-cols-1">
            {STEPS.map((s, i) => (
              <li key={s.title} className="border-t-[3px] border-[#01aef1] pt-[14px]">
                <span className="text-[13px] font-bold text-[#01aef1]">STEP {i + 1}</span>
                <b className="block text-[17px] leading-[26px] font-bold">{s.title}</b>
                <span className="mt-[4px] block text-[14px] leading-[22px] font-normal text-[#ffffffb3]">{s.text}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 6. brands */}
      <section className="py-[50px]">
        <div className={wrap}>
          <Heading kicker="Brands" title="Brands We Work With" />
          <BrandCarousel brands={home.brands} />
        </div>
      </section>

      {/* 7. projects and clients */}
      <section id="projects" className="scroll-mt-[150px] bg-white night:bg-[#082438] py-[60px]">
        <div className={wrap}>
          <Heading sample kicker="Our work" title="Recent Projects" />
          <div className="grid grid-cols-3 gap-[18px] max-[860px]:grid-cols-1">
            {PROJECTS.map((p) => (
              <article key={p.title} className="overflow-hidden rounded-[14px] border border-[#0000001a] night:border-[#ffffff1f] bg-white night:bg-[#0b2e48]">
                <div className="flex aspect-[16/9] items-center justify-center bg-[linear-gradient(135deg,#04243a,#01aef1)] text-[13px] font-bold tracking-[0.1em] text-[#ffffffb3] uppercase">Project photo</div>
                <div className="p-[18px]">
                  <span className="text-[12px] font-bold text-[#01aef1] uppercase">{p.tag}</span>
                  <h3 className="mt-[4px] text-[17px] leading-[25px] font-bold">{p.title}</h3>
                  <p className="mt-[4px] text-[13px] leading-[20px] font-normal text-[#00000099] night:text-[#ffffff99]">{p.place}</p>
                </div>
              </article>
            ))}
          </div>
          <h3 className="mt-[44px] mb-[18px] text-center text-[22px] leading-[30px] font-extrabold">Our Clients</h3>
          <ul className="grid grid-cols-6 gap-[12px] max-[860px]:grid-cols-3 max-[480px]:grid-cols-2">
            {CLIENTS.map((c) => (
              <li key={c} className="flex h-[76px] items-center justify-center rounded-[10px] border border-dashed border-[#00000033] night:border-[#ffffff33] text-[14px] font-bold text-[#00000066] night:text-[#ffffff80]">
                {c}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 8. blog */}
      <section className="py-[60px]">
        <div className={wrap}>
          <Heading kicker="Insights" title="From Our Blog" />
          <div className="grid grid-cols-3 gap-[18px] max-[860px]:grid-cols-1">
            {posts.map((p) => (
              <Link key={p.slug} href={`/blog/${p.slug}`} className="group overflow-hidden rounded-[14px] border border-[#0000001a] night:border-[#ffffff1f] bg-white night:bg-[#0b2e48]">
                <img src={p.thumb} alt="" loading="lazy" className="block aspect-[16/9] w-full object-cover" />
                <span className="block p-[18px]">
                  <span className="text-[12px] text-[#00000080] night:text-[#ffffff80]">{p.date}</span>
                  <b className="mt-[4px] line-clamp-2 text-[16px] leading-[24px] font-bold group-hover:text-[#01aef1]">{p.title}</b>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 9. closing call to action */}
      <section className="bg-[linear-gradient(110deg,#04243a,#0a6f9f)] py-[50px] text-center text-white">
        <div className={wrap}>
          <h2 className="text-[30px] leading-[40px] font-extrabold max-[560px]:text-[23px] max-[560px]:leading-[32px]">Planning a network or server project?</h2>
          <p className="mt-[8px] text-[15px] leading-[25px] font-normal text-[#ffffffbf]">Talk to our team and get a quotation that fits your budget.</p>
          <div className="mt-[22px] flex flex-wrap justify-center gap-[12px]">
            <QuoteButton className={primary}>Get a Quote</QuoteButton>
            <a href={`tel:${PHONE}`} className="inline-flex h-[46px] items-center rounded-[8px] border border-[#ffffff80] px-[28px] text-[14px] font-bold uppercase hover:bg-white hover:text-[#04243a]">
              Call {PHONE}
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
