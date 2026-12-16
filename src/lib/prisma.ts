import fs from "fs";
import path from "path";
import { PrismaClient } from "@prisma/client";

function resolveDatabaseUrl(): string {
  const envUrl = process.env.DATABASE_URL;
  // External DB (Postgres, etc.)
  if (envUrl && !envUrl.startsWith("file:")) {
    return envUrl;
  }

  const bundledDb = path.join(process.cwd(), "prisma", "dev.db");

  // On Vercel serverless, filesystem is read-only except /tmp
  if (process.env.VERCEL) {
    const tmpDb = "/tmp/kj-dev.db";
    try {
      if (!fs.existsSync(tmpDb) && fs.existsSync(bundledDb)) {
        fs.copyFileSync(bundledDb, tmpDb);
      }
      if (fs.existsSync(tmpDb)) {
        return `file:${tmpDb}`;
      }
    } catch {
      // fallback to bundled read-only path
    }
  }

  if (envUrl) return envUrl;
  return `file:${bundledDb}`;
}

const resolvedUrl = resolveDatabaseUrl();
if (!process.env.DATABASE_URL) {
  process.env.DATABASE_URL = resolvedUrl;
}

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

export const prisma =
  globalForPrisma.prisma ??
  new PrismaClient({
    datasources: {
      db: {
        url: resolvedUrl,
      },
    },
    log: process.env.NODE_ENV === "development" ? ["error", "warn"] : ["error"],
  });

if (process.env.NODE_ENV !== "production") {
  globalForPrisma.prisma = prisma;
}
