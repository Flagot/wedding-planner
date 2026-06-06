import { prisma } from "@/lib/prisma";
import Link from "next/link";
import { notFound } from "next/navigation";

export const dynamic = "force-dynamic";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params;
  const service = await prisma.service.findUnique({ where: { slug } });
  if (!service) return { title: "Service Not Found" };
  return {
    title: `${service.name} | Yared Weddings`,
    description: service.shortDescription,
  };
}

export default async function ServiceDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const service = await prisma.service.findUnique({ where: { slug } });

  if (!service) notFound();

  const features = Array.isArray(service.features)
    ? (service.features as string[])
    : [];

  return (
    <div className="py-16">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <Link
          href="/services"
          className="text-sm text-accent hover:underline"
        >
          ← Back to Services
        </Link>

        <div className="mt-8 overflow-hidden rounded-2xl bg-primary/20">
          <div
            className="h-64 bg-cover bg-center sm:h-80"
            style={{
              backgroundImage: service.imageUrl
                ? `url('${service.imageUrl}')`
                : undefined,
              backgroundColor: service.imageUrl ? undefined : "#F4E1E1",
            }}
          />
        </div>

        <div className="mt-10">
          <div className="flex items-start gap-4">
            {service.icon && (
              <span className="text-4xl">{service.icon}</span>
            )}
            <div>
              <h1 className="font-playfair text-4xl font-bold text-charcoal">
                {service.name}
              </h1>
              <p className="mt-2 text-xl font-medium text-accent">
                {service.priceRange}
              </p>
            </div>
          </div>

          <p className="mt-8 leading-relaxed text-charcoal/80">
            {service.description}
          </p>

          {features.length > 0 && (
            <div className="mt-10">
              <h2 className="font-playfair text-2xl font-semibold text-charcoal">
                What&apos;s Included
              </h2>
              <ul className="mt-4 space-y-3">
                {features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-3 text-charcoal/80"
                  >
                    <span className="mt-1 text-accent">✓</span>
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="mt-12">
            <Link
              href={`/book/${service.id}`}
              className="btn-primary inline-block"
            >
              Book This Service
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
