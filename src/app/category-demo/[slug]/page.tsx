import type { Metadata } from "next";
import CategoryPage from "@/components/demo2/category/CategoryPage";
import { seed } from "@/lib/cat-admin/seed";

export const instant = false;

export const metadata: Metadata = {
  title: "Category Demo | D CORE Solutions",
  robots: { index: false, follow: false },
};

// categories created in the demo admin are not known here; their address is rendered when it is asked for
export function generateStaticParams() {
  return seed().categories.map((c) => ({ slug: c.slug }));
}

export default async function CategoryDemoSlug({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return <CategoryPage slug={slug} />;
}
