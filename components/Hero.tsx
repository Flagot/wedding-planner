import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative flex min-h-[85vh] items-center justify-center overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=1920&q=80')",
        }}
      />
      <div className="absolute inset-0 bg-charcoal/60" />
      <div className="relative z-10 mx-auto max-w-4xl px-4 text-center">
        <p className="mb-4 text-sm font-medium uppercase tracking-[0.3em] text-primary">
          Yared Weddings
        </p>
        <h1 className="font-playfair text-4xl font-bold leading-tight text-white sm:text-5xl md:text-6xl">
          Your Dream Wedding Starts Here
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg text-white/85">
          From intimate ceremonies to grand celebrations, we bring your vision to life
          with personalized planning, stunning décor, and flawless execution.
        </p>
        <Link href="/services" className="btn-primary mt-10 !bg-white !text-charcoal hover:!bg-primary">
          Book a Service
        </Link>
      </div>
    </section>
  );
}
