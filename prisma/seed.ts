import "dotenv/config";
import { PrismaClient } from "../app/generated/prisma/client";
import { PrismaLibSql } from "@prisma/adapter-libsql";
import path from "path";

const url =
  process.env.DATABASE_URL ||
  `file:${path.join(process.cwd(), "dev.db").replace(/\\/g, "/")}`;
const authToken = process.env.TURSO_AUTH_TOKEN;
const adapter = new PrismaLibSql({ url, authToken });
const prisma = new PrismaClient({ adapter });

const services = [
  {
    name: "Full Wedding Planning",
    slug: "full-wedding-planning",
    shortDescription:
      "End-to-end planning from engagement to your perfect day.",
    description:
      "Our comprehensive wedding planning service covers every detail of your special day. From initial consultation and budget management to vendor coordination, timeline creation, and day-of execution, our experienced planners ensure a seamless and stress-free experience. We handle venue selection, décor concepts, guest logistics, and rehearsal coordination so you can focus on celebrating your love story.",
    priceRange: "from $5,000",
    icon: "💍",
    imageUrl:
      "https://images.unsplash.com/photo-1519741497674-611481863552?w=800&q=80",
    features: [
      "Dedicated wedding planner",
      "Vendor sourcing & management",
      "Budget tracking & optimization",
      "Timeline & checklist creation",
      "Day-of coordination",
      "Unlimited consultations",
    ],
  },
  {
    name: "Venue Decoration",
    slug: "venue-decoration",
    shortDescription:
      "Transform any space into a romantic wedding wonderland.",
    description:
      "Create the atmosphere of your dreams with our bespoke venue decoration service. We design and install stunning floral arrangements, elegant table settings, ambient lighting, and custom backdrops tailored to your theme and color palette. Whether you envision a rustic garden affair or a glamorous ballroom celebration, our décor team brings your vision to life.",
    priceRange: "from $800",
    icon: "🌸",
    imageUrl:
      "https://images.unsplash.com/photo-1464360182602-928a98d93c48?w=800&q=80",
    features: [
      "Custom theme design",
      "Floral arrangements",
      "Table & chair styling",
      "Ambient lighting setup",
      "Ceremony arch & aisle décor",
      "Setup & teardown included",
    ],
  },
  {
    name: "Photography & Video",
    slug: "photography-video",
    shortDescription:
      "Capture every precious moment with professional artistry.",
    description:
      "Preserve your wedding memories forever with our talented photography and videography team. We offer candid documentary-style coverage, elegant posed portraits, and cinematic highlight films. Our packages include pre-wedding shoots, full-day coverage, edited digital galleries, and beautifully crafted wedding films you'll treasure for generations.",
    priceRange: "from $1,500",
    icon: "📸",
    imageUrl:
      "https://images.unsplash.com/photo-1606216794074-735e91aa2c92?w=800&q=80",
    features: [
      "Professional photographer",
      "Cinematic videographer",
      "Full-day coverage",
      "Edited digital gallery",
      "Highlight wedding film",
      "Pre-wedding engagement shoot",
    ],
  },
  {
    name: "Catering",
    slug: "catering",
    shortDescription:
      "Exquisite cuisine crafted for your celebration.",
    description:
      "Delight your guests with exceptional catering tailored to your tastes and dietary requirements. Our culinary team creates custom menus featuring locally sourced ingredients, from elegant plated dinners to lavish buffet spreads and cocktail hour hors d'oeuvres. We coordinate seamlessly with your venue and handle all service staff for a flawless dining experience.",
    priceRange: "from $2,000",
    icon: "🍽️",
    imageUrl:
      "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&q=80",
    features: [
      "Custom menu design",
      "Tasting session included",
      "Professional service staff",
      "Bar & beverage packages",
      "Dietary accommodations",
      "Cake cutting service",
    ],
  },
  {
    name: "Wedding Cake",
    slug: "wedding-cake",
    shortDescription: "Stunning custom cakes as sweet as your love story.",
    description:
      "The centerpiece of your reception deserves to be extraordinary. Our master bakers craft bespoke wedding cakes in any style—from classic tiered elegance to modern minimalist designs. Choose from a wide range of flavors, fillings, and finishes. Each cake is made fresh with premium ingredients and designed to complement your wedding theme perfectly.",
    priceRange: "from $300",
    icon: "🎂",
    imageUrl:
      "https://images.unsplash.com/photo-1535254973040-607b474cb50d?w=800&q=80",
    features: [
      "Custom design consultation",
      "Multiple flavor options",
      "Tiered or single-tier designs",
      "Fresh premium ingredients",
      "Delivery & setup",
      "Cake topper included",
    ],
  },
  {
    name: "Music & Entertainment",
    slug: "music-entertainment",
    shortDescription:
      "Set the perfect mood with live music and entertainment.",
    description:
      "Keep your guests dancing all night with our curated music and entertainment packages. Choose from live bands, DJ services, string quartets for ceremony, or a combination tailored to your celebration. We handle sound equipment, microphones for speeches, and lighting to create an unforgettable party atmosphere.",
    priceRange: "from $600",
    icon: "🎵",
    imageUrl:
      "https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=800&q=80",
    features: [
      "Professional DJ or live band",
      "Ceremony music options",
      "Premium sound system",
      "Wireless microphones",
      "Dance floor lighting",
      "Custom playlist curation",
    ],
  },
];

async function main() {
  console.log("Seeding database...");

  for (const service of services) {
    await prisma.service.upsert({
      where: { slug: service.slug },
      update: service,
      create: service,
    });
  }

  console.log("Seeded 6 services successfully.");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
