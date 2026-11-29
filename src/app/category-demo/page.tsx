import type { Metadata } from "next";
import CategoryPage from "@/components/demo2/category/CategoryPage";

export const metadata: Metadata = {
  title: "Category Demo | D CORE Solutions",
  robots: { index: false, follow: false },
};

export default function CategoryDemo() {
  return <CategoryPage slug="network-switch" />;
}
