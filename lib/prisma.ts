import { PrismaClient } from "@/app/generated/prisma/client";
import { PrismaLibSql } from "@prisma/adapter-libsql";
import path from "path";

const globalForPrisma = globalThis as unknown as { prisma: PrismaClient };

function createPrismaClient() {
  // In production (e.g. Vercel) set DATABASE_URL to your Turso libsql URL
  // (libsql://...) and TURSO_AUTH_TOKEN to the database auth token.
  // Locally we fall back to a SQLite file so dev works with no extra setup.
  const url =
    process.env.DATABASE_URL ||
    `file:${path.join(process.cwd(), "dev.db").replace(/\\/g, "/")}`;
  const authToken = process.env.TURSO_AUTH_TOKEN;

  const adapter = new PrismaLibSql({ url, authToken });
  return new PrismaClient({ adapter });
}

export const prisma = globalForPrisma.prisma || createPrismaClient();

if (process.env.NODE_ENV !== "production") {
  globalForPrisma.prisma = prisma;
}
