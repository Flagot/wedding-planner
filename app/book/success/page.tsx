import Link from "next/link";

interface PageProps {
  searchParams: Promise<{ ref?: string }>;
}

export default async function BookingSuccessPage({ searchParams }: PageProps) {
  const { ref } = await searchParams;

  return (
    <div className="flex min-h-[60vh] items-center justify-center py-16">
      <div className="card mx-auto max-w-lg text-center">
        <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-primary text-4xl">
          ✓
        </div>
        <h1 className="mt-6 font-playfair text-3xl font-bold text-charcoal">
          Booking Submitted!
        </h1>
        <p className="mt-4 text-charcoal/70">
          Thank you for choosing Yared Weddings. We&apos;ve received your booking request and payment receipt.
        </p>
        {ref && (
          <div className="mt-6 rounded-xl bg-primary/30 px-6 py-4">
            <p className="text-sm text-charcoal/70">Your booking reference number</p>
            <p className="mt-1 font-playfair text-2xl font-bold tracking-wider text-charcoal">
              {ref}
            </p>
          </div>
        )}
        <p className="mt-4 text-sm text-charcoal/60">
          Our team will review your submission and confirm your booking within 1–2 business days.
        </p>
        <Link href="/" className="btn-primary mt-8 inline-block">
          Return Home
        </Link>
      </div>
    </div>
  );
}
