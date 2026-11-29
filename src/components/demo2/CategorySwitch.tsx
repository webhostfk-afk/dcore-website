import { home } from "@/data/home";
import { getCategory } from "@/lib/categories";
import SwitchBoard, { type Port } from "./SwitchBoard";

// "Shop by Category" of demo 2, drawn as a 16-port network switch. The counts and products come from the catalogue.
export default function CategorySwitch() {
  const ports: Port[] = home.categories.map((c) => {
    const data = getCategory(c.href.split("/").filter(Boolean))?.data;
    const list = (data?.products ?? []).filter((p) => p.image && !p.image.src.includes("/placeholder"));
    // products with a price are shown first
    const picks = [...list.filter((p) => !p.requestPrice), ...list.filter((p) => p.requestPrice)].slice(0, 3);
    return {
      title: c.title,
      href: c.href,
      icon: c.image.src,
      total: data?.total ?? 0,
      products: picks.map((p) => ({ id: p.id, name: p.name, href: p.href, image: p.image!.src, price: p.requestPrice ? null : p.price })),
    };
  });

  return (
    <div className="dcore-switch py-[56px] text-(--sw-title) [background:var(--sw-bg)] max-[600px]:py-[36px]">
      <div className="mx-auto w-full max-w-[1180px] px-[15px]">
        <div className="mb-[30px] text-center">
          <span className="text-[12px] leading-[20px] font-bold tracking-[0.14em] text-[#01aef1] uppercase">Shop by Category</span>
          <h2 className="mt-[4px] text-[36px] leading-[44px] font-extrabold max-[600px]:text-[26px] max-[600px]:leading-[34px]">Plug Into What You Need</h2>
          <p className="mt-[6px] text-[15px] leading-[25px] font-normal text-(--sw-text)">Every port is a category. Pick one and see what is connected to it.</p>
        </div>
        <SwitchBoard ports={ports} />
      </div>
    </div>
  );
}
