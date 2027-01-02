import type { NextConfig } from "next";
import path from "path";

// Set at build/deploy time once Supabase Storage is provisioned.
const supabaseHostname = process.env.NEXT_PUBLIC_SUPABASE_URL
  ? new URL(process.env.NEXT_PUBLIC_SUPABASE_URL).hostname
  : undefined;
const supabaseAssetHostname = "gmnnifngyjjksorcziow.supabase.co";

const nextConfig: NextConfig = {
  env: {
    // Netlify publishes only redirects. Exclude other test deployments as well.
    CHP_LIVE_SITE: String(process.env.NETLIFY !== "true" &&
      process.env.CONTEXT !== "deploy-preview" && process.env.CONTEXT !== "branch-deploy" &&
      process.env.VERCEL_ENV !== "preview" && process.env.VERCEL_GIT_REPO_OWNER?.toLowerCase() !== "x3samm"),
    CHP_CAMP_PREVIEW: String(process.env.CONTEXT === "deploy-preview" ||
      process.env.CONTEXT === "branch-deploy" || process.env.VERCEL_ENV === "preview"),
  },
  turbopack: {
    root: path.resolve(__dirname),
  },
  images: {
    // Vercel currently returns 402 for fresh optimization requests on this project.
    // Serve source images directly until image optimization is available again.
    unoptimized: true,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
      {
        protocol: "https",
        hostname: "plus.unsplash.com",
      },
      {
        protocol: "https",
        hostname: "cdn.s3waas.gov.in",
      },
      {
        protocol: "https",
        hostname: supabaseAssetHostname,
        pathname: "/storage/v1/object/public/**",
      },
      {
        protocol: "https",
        hostname: "duhvjxxyipcfeywsminh.supabase.co",
        pathname: "/storage/v1/object/public/chp-gallery/**",
      },
      ...(supabaseHostname
        ? [
          {
            protocol: "https" as const,
            hostname: supabaseHostname,
            pathname: "/storage/v1/object/public/**",
          },
        ]
        : []),
    ],
  },
};

export default nextConfig;
