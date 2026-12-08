// Best-effort instance-local protection; not a distributed quota or billing cap.
const buckets = new Map();
export function clientKey(req, env) {
  const forwarded = env.VERCEL === "1" ? req.headers?.["x-vercel-forwarded-for"] : null;
  return (typeof forwarded === "string" && forwarded.split(",")[0].trim()) || req.socket?.remoteAddress || "unknown";
}
export function reserveGeneration(req, env) {
  const now = Date.now();
  for (const [key, value] of buckets) if (!value.active && value.until <= now) buckets.delete(key);
  const key = clientKey(req, env);
  let bucket = buckets.get(key);
  if (!bucket || (!bucket.active && bucket.until <= now)) {
    if (buckets.size >= 5000) return null;
    bucket = { count: 0, active: 0, until: now + 60000 };
    buckets.set(key, bucket);
  }
  if (bucket.active >= 2 || bucket.count >= 6) return null;
  bucket.active++; bucket.count++;
  return () => { bucket.active = Math.max(0, bucket.active - 1); };
}
