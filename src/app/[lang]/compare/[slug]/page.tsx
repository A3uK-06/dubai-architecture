import Page, { generateMetadata as baseGenerateMetadata } from "../../../compare/[slug]/page";
import { DISTRICT_COMPARISONS } from "@/data/comparisons";

export const dynamic = "force-static";

export function generateStaticParams() {
  const langs = ["ru","ar","hi","zh","de","fr","ur","it","tr"];
  const items = DISTRICT_COMPARISONS.map((c) => ({ slug: c.slug }));
  return langs.flatMap((lang) => items.map((item) => ({ lang, slug: item.slug })));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string; slug: string }>;
}) {
  const { slug } = await params;
  return baseGenerateMetadata({ params: Promise.resolve({ slug }) });
}

export default async function LangSlugPage({
  params,
}: {
  params: Promise<{ lang: string; slug: string }>;
}) {
  const { slug } = await params;
  return <Page params={Promise.resolve({ slug })} />;
}
