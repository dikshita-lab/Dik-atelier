import type { Metadata } from "next";
import SectionPage from "@/components/SectionPage";

export const metadata: Metadata = {
  title: "Traditional",
  description: "Handwoven sarees, lehengas, salwar suits and kurtis by Dik Atelier.",
};

export default async function TraditionalPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string | string[] }>;
}) {
  const { category } = await searchParams;
  return <SectionPage section="traditional" category={typeof category === "string" ? category : undefined} />;
}
