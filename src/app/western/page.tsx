import type { Metadata } from "next";
import SectionPage from "@/components/SectionPage";

export const metadata: Metadata = {
  title: "Western",
  description: "Dresses, tops, co-ord sets, skirts and jackets by Dik Atelier.",
};

export default async function WesternPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string | string[] }>;
}) {
  const { category } = await searchParams;
  return <SectionPage section="western" category={typeof category === "string" ? category : undefined} />;
}
