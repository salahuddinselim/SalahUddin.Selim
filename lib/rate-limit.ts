type RateLimitFn = (
  identifier: string,
) => Promise<{ success: boolean; remaining: number; reset: number }>

interface InMemoryEntry {
  count: number
  resetAt: number
}

function createInMemoryLimiter(max: number, windowMs: number): RateLimitFn {
  const store = new Map<string, InMemoryEntry>()
  const cleanup = setInterval(() => {
    const now = Date.now()
    for (const [key, entry] of store) {
      if (now > entry.resetAt) store.delete(key)
    }
  }, 60_000)
  if (cleanup.unref) cleanup.unref()

  return async (identifier: string) => {
    const now = Date.now()
    const entry = store.get(identifier)
    if (!entry || now > entry.resetAt) {
      store.set(identifier, { count: 1, resetAt: now + windowMs })
      return { success: true, remaining: max - 1, reset: now + windowMs }
    }
    entry.count++
    if (entry.count > max) {
      return { success: false, remaining: 0, reset: entry.resetAt }
    }
    return { success: true, remaining: max - entry.count, reset: entry.resetAt }
  }
}

export interface RateLimitConfig {
  max: number
  windowMs: number
}

/**
 * Upstash credentials under either name: UPSTASH_* when copied by hand from
 * Upstash, KV_* when Vercel's Marketplace integration sets them. Pairs are never
 * mixed, since a URL from one database with a token from another always fails.
 */
export function getRedisCredentials(
  env: Record<string, string | undefined> = process.env,
): { url: string; token: string } | null {
  const pairs = [
    [env.UPSTASH_REDIS_REST_URL, env.UPSTASH_REDIS_REST_TOKEN],
    [env.KV_REST_API_URL, env.KV_REST_API_TOKEN],
  ]
  for (const [url, token] of pairs) {
    if (url && token) return { url, token }
  }
  return null
}

const limiters = new Map<string, RateLimitFn>()

// Vercel's edge network sets `x-vercel-forwarded-for` itself and it cannot be
// spoofed by the client. Plain `x-forwarded-for` is client-appendable, and
// trusted proxies append the real IP to the *end* of the list, not the start,
// so we take the last entry rather than the first when falling back to it.
export function getIP(request: Request): string {
  const vercelIp = request.headers.get("x-vercel-forwarded-for")
  if (vercelIp) return vercelIp.split(",")[0]?.trim() ?? "unknown"

  const forwardedFor = request.headers.get("x-forwarded-for")
  if (forwardedFor) {
    const parts = forwardedFor.split(",").map((p) => p.trim())
    return parts[parts.length - 1] ?? "unknown"
  }

  return request.headers.get("x-real-ip") ?? "unknown"
}

/** Limits per client IP, or per `identifier` when given (e.g. one shared bucket for everyone). */
export async function checkRateLimit(
  request: Request,
  name: string,
  config: RateLimitConfig,
  identifier?: string,
) {
  let limiter = limiters.get(name)
  if (!limiter) {
    const credentials = getRedisCredentials()

    if (credentials) {
      try {
        const { Ratelimit } = await import("@upstash/ratelimit")
        const { Redis } = await import("@upstash/redis")

        const redis = new Redis(credentials)
        const ratelimit = new Ratelimit({
          redis,
          limiter: Ratelimit.slidingWindow(config.max, `${config.windowMs}ms`),
          prefix: `ratelimit:${name}`,
          analytics: true,
        })
        const fallback = createInMemoryLimiter(config.max, config.windowMs)
        limiter = async (identifier: string) => {
          try {
            const result = await ratelimit.limit(identifier)
            return {
              success: result.success,
              remaining: result.remaining,
              reset: result.reset,
            }
          } catch (err) {
            // Wrong credentials or an outage must not take down chat and contact.
            console.error("Redis rate limit failed, using in-memory limit:", err)
            return fallback(identifier)
          }
        }
      } catch {
        limiter = createInMemoryLimiter(config.max, config.windowMs)
      }
    } else {
      limiter = createInMemoryLimiter(config.max, config.windowMs)
    }
    limiters.set(name, limiter)
  }

  return limiter(identifier ?? getIP(request))
}
