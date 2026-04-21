import { z } from "zod";

const EnvSchema = z.object({
  NEXT_PUBLIC_BACKEND_URL: z.string().url({
    message: "NEXT_PUBLIC_BACKEND_URL must be a valid URL (e.g. https://api.example.com)",
  }),
  JWT_COOKIE_NAME: z.string().min(1).default("platform_jwt"),
  REFRESH_COOKIE_NAME: z.string().min(1).default("platform_refresh"),
  COOKIE_DOMAIN: z.string().optional(),
  STORE_SLUG: z.string().min(1).default("default"),
});

const parsed = EnvSchema.safeParse({
  NEXT_PUBLIC_BACKEND_URL: process.env.NEXT_PUBLIC_BACKEND_URL,
  JWT_COOKIE_NAME: process.env.JWT_COOKIE_NAME,
  REFRESH_COOKIE_NAME: process.env.REFRESH_COOKIE_NAME,
  COOKIE_DOMAIN: process.env.COOKIE_DOMAIN,
  STORE_SLUG: process.env.STORE_SLUG,
});

if (!parsed.success) {
  const message = parsed.error.issues
    .map((err) => `${err.path.join(".") || "env"}: ${err.message}`)
    .join(", ");
  throw new Error(`Invalid environment configuration: ${message}`);
}

export const env = parsed.data;
