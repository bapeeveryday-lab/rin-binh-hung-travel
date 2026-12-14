// SITE_URL có thể đặt thủ công trong Vercel; nếu bỏ trống sẽ tự nhận domain preview/production của Vercel.
const vercelHost = process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.VERCEL_URL;
export const SITE_URL = process.env.SITE_URL || (vercelHost ? `https://${vercelHost}` : "http://localhost:3000");
