import ServiceCard from "@/components/ServiceCard";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Services | Yared Weddings",
  description: "Browse all our wedding planning services and book your perfect package.",
};

export default async function ServicesPage() {
  const services = await prisma.service.findMany({
    orderBy: { createdAt: "asc" },
  });

  return (
    <div className="py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h1 className="font-playfair text-4xl font-bold text-charcoal">
            Our Wedding Services
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-charcoal/70">
            Choose from our range of premium wedding services, each crafted to make your celebration unforgettable.
          </p>
        </div>

        <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <ServiceCard
              key={service.id}
              id={service.id}
              name={service.name}
              slug={service.slug}
              shortDescription={service.shortDescription}
              icon={service.icon}
              priceRange={service.priceRange}
              variant="full"
            />
          ))}
        </div>
      </div>
    </div>
  );
}
