import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { QuoteProvider } from "@/components/demo/Quote";
import D2Footer from "@/components/demo2/D2Footer";
import D2Page from "@/components/demo2/D2Page";
import Demo2Header from "@/components/demo2/Demo2Header";
import TopBar from "@/components/demo2/TopBar";
import DossierView from "@/components/demo2/product/DossierView";
import SideMenu from "@/components/layout/SideMenu";
import { erpProduct, sameCategory } from "@/lib/product-demo/seed";

export const instant = false;

// Preview of the corporate + e-commerce product page. /product-demo-2 shows the Cisco C1300; /product-demo-2/<product address> shows any product.
const DEFAULT = ["cisco-c1300-24p-4g-24-port-gigabit-poe-managed-switch-with-4-gigabit-sfp-uplink-ports"];

export async function generateMetadata({ params }: { params: Promise<{ slug?: string[] }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = erpProduct(slug ?? DEFAULT);
  return { title: p ? `${p.seo_title || p.name} | Product Demo 2` : "Product Demo 2", description: p?.seo_description, robots: { index: false, follow: false } };
}

export default async function ProductDemo({ params }: { params: Promise<{ slug?: string[] }> }) {
  const { slug } = await params;
  const p = erpProduct(slug ?? DEFAULT);
  if (!p) notFound();
  return (
    <QuoteProvider>
      <D2Page className="bg-[#f0fafe] night:bg-[#061c2e] [--d2-head:96px] max-[1023px]:[--d2-head:72px]">
        <TopBar />
        <Demo2Header />
        <DossierView p={p} related={sameCategory(p, 10)} />
        <D2Footer />
      </D2Page>
      <SideMenu />
    </QuoteProvider>
  );
}
