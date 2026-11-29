import type { Metadata } from "next";
import DemoHome from "@/components/demo/DemoHome";
import { QuoteProvider } from "@/components/demo/Quote";
import CategorySwitch from "@/components/demo2/CategorySwitch";
import D2Footer from "@/components/demo2/D2Footer";
import D2Page from "@/components/demo2/D2Page";
import Demo2Header from "@/components/demo2/Demo2Header";
import HeroShowcase from "@/components/demo2/HeroShowcase";
import TopBar from "@/components/demo2/TopBar";
import SideMenu from "@/components/layout/SideMenu";

// Second preview: top bar, light header and a full-width product slider above the same sections as demo 1.
export const metadata: Metadata = {
  title: "Homepage Demo 2 | D CORE Solutions",
  robots: { index: false, follow: false },
};

export default function HomeDemo2() {
  return (
    <QuoteProvider>
      {/* --d2-head: header height, the slider slides up underneath it */}
      <D2Page className="bg-[#f0fafe] night:bg-[#061c2e] [--d2-head:96px] max-[1023px]:[--d2-head:72px]">
        <TopBar />
        <Demo2Header />
        <DemoHome hero={<HeroShowcase />} categories={<CategorySwitch />} />
        <D2Footer />
      </D2Page>
      <SideMenu />
    </QuoteProvider>
  );
}
