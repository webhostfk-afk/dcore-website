import type { Metadata } from "next";
import AdminApp from "@/components/category-admin/AdminApp";
import { parents, seed } from "@/lib/cat-admin/seed";

// Front-end only demo of the category admin: no login and no server, changes stay in the browser.
export const metadata: Metadata = {
  title: "Category Admin (Demo) | D CORE Solutions",
  robots: { index: false, follow: false },
};

export default function CategoryAdminPage() {
  return <AdminApp seed={seed()} parentList={parents()} />;
}
