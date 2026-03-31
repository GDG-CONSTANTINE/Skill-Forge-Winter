import type { Metadata } from "next";
import { notFound } from "next/navigation";

import Footer from "@/components/layouts/footer";
import HomeLayout from "@/components/layouts/home-layout";
import PageWrapper from "@/components/layouts/page-wrapper";
import WorkshopDetailPageContent from "@/components/workshops/workshop-detail-page-content";
import { workshopSlugIndex } from "@/data/workshops";

type WorkshopDetailPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export async function generateMetadata({
  params,
}: WorkshopDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const workshop = workshopSlugIndex.get(slug);

  if (!workshop) {
    return {
      title: "Workshop not found | Build with AI",
    };
  }

  return {
    title: `${workshop.title} | Build with AI`,
    description: workshop.description,
  };
}

export default async function WorkshopDetailPage({
  params,
}: WorkshopDetailPageProps) {
  const { slug } = await params;
  const workshop = workshopSlugIndex.get(slug);

  if (!workshop) {
    notFound();
  }

  return (
    <PageWrapper>
      <HomeLayout>
        <div className="py-5 md:py-8">
          <WorkshopDetailPageContent workshop={workshop} />
        </div>
        <Footer />
      </HomeLayout>
    </PageWrapper>
  );
}
