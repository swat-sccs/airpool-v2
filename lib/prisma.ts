import { PrismaClient } from "@prisma/client";

// Reuse one PrismaClient per server process. Creating a new client in every
// request/render opens a new connection pool each time and exhausts MariaDB
// connections; in dev, hot reloads would do the same without the global.
const globalForPrisma = globalThis as unknown as { prisma?: PrismaClient };

export const prisma = globalForPrisma.prisma ?? new PrismaClient();

if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = prisma;
