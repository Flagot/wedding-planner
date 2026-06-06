const steps = [
  {
    number: "01",
    title: "Choose a Service",
    description:
      "Browse our curated wedding services and select the perfect package for your celebration.",
  },
  {
    number: "02",
    title: "Upload Payment Receipt",
    description:
      "Complete your bank transfer and upload your receipt for verification — simple and secure.",
  },
  {
    number: "03",
    title: "We Confirm Your Booking",
    description:
      "Our team reviews your submission and confirms your booking with a personal follow-up.",
  },
];

export default function HowItWorks() {
  return (
    <section className="bg-primary/30 py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="font-playfair text-3xl font-bold text-charcoal sm:text-4xl">
            How It Works
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-charcoal/70">
            Three simple steps to secure your dream wedding services.
          </p>
        </div>

        <div className="mt-14 grid gap-8 md:grid-cols-3">
          {steps.map((step) => (
            <div key={step.number} className="card text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary font-playfair text-xl font-bold text-charcoal">
                {step.number}
              </div>
              <h3 className="mt-6 font-playfair text-xl font-semibold text-charcoal">
                {step.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-charcoal/70">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
