import { writeFileSync } from "node:fs";
import path from "node:path";

const baseUrl = process.env.SITE_URL?.replace(/\/+$/, "");

if (!baseUrl) {
  throw new Error("Please set the SITE_URL environment variable.");
}

const robots: Record<string, string | string[]> = {
  "User-agent": "*",
  Allow: "/",
  Sitemap: `${baseUrl}/map.xml`,
};

const content = Object.entries(robots)
  .flatMap(([key, value]) =>
    (Array.isArray(value) ? value : [value]).map((item) => `${key}: ${item}`),
  )
  .join("\n");

const outputPath = path.join(process.cwd(), "public", "robots.txt");

writeFileSync(outputPath, `${content}\n`, "utf8");

console.log("Generated robots.txt successfully.");
