import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { MENU_CATEGORIES, getMenuCategoryBySlug } from "@/data/menus";
import { PageHero } from "@/components/layout/PageHero";
import { MenuExplorer } from "@/components/dining/MenuExplorer";
import { createPageMetadata } from "@/lib/metadata";

export function generateStaticParams() {
  return MENU_CATEGORIES.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const cat = getMenuCategoryBySlug(slug);
  if (!cat) return { title: "Menu Not Found" };
  return createPageMetadata({
    title: `${cat.name} Menu`,
    description: cat.description,
    image: cat.heroImage,
  });
}

export default async function IndividualMenuPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const category = getMenuCategoryBySlug(slug);
  if (!category) notFound();

  return (
    <>
      <PageHero
        eyebrow={category.subtitle}
        title={category.name}
        description={category.description}
        image={category.heroImage}
        imageAlt={category.name}
        compact
        align="left"
      >
        <Link
          href="/menus"
          className="inline-flex items-center gap-2 text-[0.76rem] font-semibold uppercase tracking-[0.16em] text-warm-ivory/90 hover:text-champagne-gold transition-colors"
        >
          <ArrowLeft className="w-4 h-4" strokeWidth={1.6} />
          Back to Full Food Menu
        </Link>
      </PageHero>

      <MenuExplorer initialCategorySlug={category.slug} lockCategory />
    </>
  );
}
