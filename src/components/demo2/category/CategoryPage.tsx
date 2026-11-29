import { QuoteProvider } from "@/components/demo/Quote";
import D2Footer from "@/components/demo2/D2Footer";
import D2Page from "@/components/demo2/D2Page";
import Demo2Header from "@/components/demo2/Demo2Header";
import TopBar from "@/components/demo2/TopBar";
import SideMenu from "@/components/layout/SideMenu";
import { brandLogos, seed } from "@/lib/cat-admin/seed";
import CategoryView from "./CategoryView";

// The frame around a category of the demo.
export default function CategoryPage({ slug }: { slug: string }) {
  return (
    <QuoteProvider>
      <D2Page className="bg-[#f0fafe] night:bg-[#061c2e] [--d2-head:96px] max-[1023px]:[--d2-head:72px]">
        <TopBar />
        <Demo2Header />
        <CategoryView slug={slug} seed={seed()} logos={brandLogos()} />
        <D2Footer />
      </D2Page>
      <SideMenu />
    </QuoteProvider>
  );
}
