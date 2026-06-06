import Hero from "@/components/Hero";
import HowItWorks from "@/components/HowItWorks";
import Portfolio from "@/components/Portfolio";
import ServiceCard from "@/components/ServiceCard";
import Testimonials from "@/components/Testimonials";
import { prisma } from "@/lib/prisma";
import Link from "next/link";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const services = await prisma.service.findMany({
    take: 6,
    orderBy: { createdAt: "asc" },
  });

  return (
    <>
      <Hero />

      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="font-playfair text-3xl font-bold text-charcoal sm:text-4xl">
              Our Services
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-charcoal/70">
              Everything you need to create the wedding of your dreams.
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
                variant="preview"
              />
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link href="/services" className="btn-secondary">
              View All Services
            </Link>
          </div>
        </div>
      </section>

      <Portfolio />
      <HowItWorks />
      <Testimonials />
    </>
  );
}
