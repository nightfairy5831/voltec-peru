import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { services } from "@/data/mock-data";
import ServiceDetailContent from "@/components/sections/ServiceDetailContent";

export function generateStaticParams() {
  return services.map((service) => ({
    slug: service.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);

  if (!service) {
    return {
      title: "Servicio no encontrado | VOLTEC Peru",
    };
  }

  return {
    title: `${service.title} | VOLTEC Peru`,
    description: service.shortDescription,
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);

  if (!service) {
    notFound();
  }

  return <ServiceDetailContent service={service} />;
}
