import Link from "next/link";

interface ServiceCardProps {
  id: string;
  name: string;
  slug: string;
  shortDescription: string;
  icon?: string | null;
  priceRange: string;
  variant?: "preview" | "full";
}

export default function ServiceCard({
  id,
  name,
  slug,
  shortDescription,
  icon,
  priceRange,
  variant = "preview",
}: ServiceCardProps) {
  return (
    <div className="card flex flex-col">
      <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-primary text-2xl">
        {icon || "✨"}
      </div>
      <h3 className="font-playfair text-xl font-semibold text-charcoal">{name}</h3>
      <p className="mt-2 flex-1 text-sm leading-relaxed text-charcoal/70">
        {shortDescription}
      </p>
      {variant === "full" && (
        <p className="mt-3 font-medium text-accent">{priceRange}</p>
      )}
      <div className="mt-6">
        {variant === "preview" ? (
          <Link
            href={`/services/${slug}`}
            className="text-sm font-medium text-accent underline-offset-4 hover:underline"
          >
            View Details →
          </Link>
        ) : (
          <Link href={`/book/${id}`} className="btn-primary w-full text-center !py-2.5">
            Book Now
          </Link>
        )}
      </div>
    </div>
  );
}
