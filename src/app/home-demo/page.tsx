import type { Metadata } from "next";
import DemoHeader from "@/components/demo/DemoHeader";
import DemoHome from "@/components/demo/DemoHome";
import { QuoteProvider } from "@/components/demo/Quote";
import Footer from "@/components/layout/Footer";
import SideMenu from "@/components/layout/SideMenu";

// Preview of the corporate + e-commerce home page. The live home page ("/") is unchanged.
export const metadata: Metadata = {
  title: "Homepage Demo | D CORE Solutions",
  robots: { index: false, follow: false },
};

export default function HomeDemo() {
  return (
    <QuoteProvider>
      <div className="bg-[#fff6e5] px-[15px] py-[5px] text-center text-[13px] leading-[20px] font-bold text-[#9a5f00]">Demo preview: figures, services, projects and clients are sample data.</div>
      <DemoHeader />
      <DemoHome />
      <Footer />
      <SideMenu />
    </QuoteProvider>
  );
}
