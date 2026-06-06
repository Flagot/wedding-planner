import BookingForm from "@/components/BookingForm";
import { prisma } from "@/lib/prisma";
import Link from "next/link";
import { notFound } from "next/navigation";

export const dynamic = "force-dynamic";

interface PageProps {
  params: Promise<{ serviceId: string }>;
}

export async function generateMetadata({ params }: PageProps) {
  const { serviceId } = await params;
  const service = await prisma.service.findUnique({ where: { id: serviceId } });
  if (!service) return { title: "Book Service" };
  return {
    title: `Book ${service.name} | Yared Weddings`,
  };
}

export default async function BookPage({ params }: PageProps) {
  const { serviceId } = await params;
  const service = await prisma.service.findUnique({ where: { id: serviceId } });

  if (!service) notFound();

  return (
    <div className="py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Link href={`/services/${service.slug}`} className="text-sm text-accent hover:underline">
          ← Back to {service.name}
        </Link>
        <h1 className="mt-4 font-playfair text-3xl font-bold text-charcoal">
          Book: {service.name}
        </h1>
        <p className="mt-2 text-charcoal/70">
          Complete the form below to request your booking.
        </p>
        <div className="mt-10">
          <BookingForm service={service} />
        </div>
      </div>
    </div>
  );
}
