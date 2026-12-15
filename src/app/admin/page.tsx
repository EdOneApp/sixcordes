import type { Metadata } from "next";
import AdminClient from "./AdminClient";

export const metadata: Metadata = { title: "Administration", robots: { index: false, follow: false } };

export default function AdminPage() {
  return <section className="min-h-[80vh] bg-velin px-5 pb-20 pt-32 md:px-10"><AdminClient /></section>;
}
