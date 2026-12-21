import { redirect } from "next/navigation";
import { getAllPrelanders } from "@/lib/content";

export function generateStaticParams() {
  return getAllPrelanders().map((item) => ({ slug: item.slug }));
}

export default async function LegacyPrelanderRedirect({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  redirect(`/go/${slug}`);
}
