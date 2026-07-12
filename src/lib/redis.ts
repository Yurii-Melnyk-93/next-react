import "server-only";
import Redis from "ioredis";

const globalForRedis = globalThis as unknown as { redis?: Redis };

export const redis =
  globalForRedis.redis ??
  new Redis(process.env.REDIS_URL ?? "redis://localhost:6379", {
    maxRetriesPerRequest: 1,
    lazyConnect: true,
  });

if (process.env.NODE_ENV !== "production") {
  globalForRedis.redis = redis;
}

// ioredis rethrows unhandled "error" events as uncaught exceptions — every call site
// already wraps reads/writes in try/catch, so this listener just prevents that crash.
redis.on("error", () => {});

export function invoicesCacheKey(organizationId: string): string {
  return `invoices:${organizationId}`;
}
