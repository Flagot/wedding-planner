const testimonials = [
  {
    name: "Sarah & James",
    text: "Yared Weddings made our wedding absolutely magical. Every detail was perfect, and we could truly enjoy our day without any stress.",
    initials: "SJ",
  },
  {
    name: "Emily & Michael",
    text: "From the first consultation to the last dance, the team was professional, creative, and incredibly attentive to our wishes.",
    initials: "EM",
  },
  {
    name: "Olivia & David",
    text: "The venue decoration exceeded our wildest dreams. Our guests are still talking about how beautiful everything looked!",
    initials: "OD",
  },
];

export default function Testimonials() {
  return (
    <section className="py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="font-playfair text-3xl font-bold text-charcoal sm:text-4xl">
            Happy Couples
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-charcoal/70">
            Hear from couples who trusted us with their special day.
          </p>
        </div>

        <div className="mt-14 grid gap-8 md:grid-cols-3">
          {testimonials.map((t) => (
            <div key={t.name} className="card">
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary font-medium text-charcoal">
                  {t.initials}
                </div>
                <div>
                  <p className="font-playfair font-semibold text-charcoal">{t.name}</p>
                  <div className="flex text-accent">
                    {"★★★★★".split("").map((star, i) => (
                      <span key={i}>{star}</span>
                    ))}
                  </div>
                </div>
              </div>
              <p className="mt-4 text-sm italic leading-relaxed text-charcoal/70">
                &ldquo;{t.text}&rdquo;
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
