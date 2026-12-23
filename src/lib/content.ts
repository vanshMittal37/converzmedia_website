import fs from "node:fs";
import path from "node:path";
import type { z } from "zod";
import {
  aboutPageSchema,
  advertisersPageSchema,
  caseStudiesPageSchema,
  contactPageSchema,
  homePageSchema,
  prelanderSchema,
  publishersPageSchema,
  qualityPageSchema,
  servicesPageSchema,
  siteSchema,
  verticalSchema,
  verticalsIndexPageSchema,
  type AboutPageContent,
  type AdvertisersPageContent,
  type CaseStudiesPageContent,
  type ContactPageContent,
  type HomePageContent,
  type PrelanderContent,
  type PublishersPageContent,
  type QualityPageContent,
  type ServicesPageContent,
  type SiteContent,
  type VerticalContent,
  type VerticalsIndexPageContent,
} from "@/lib/schemas";

const CONTENT_ROOT = path.join(process.cwd(), "content");

function formatZodError(relativePath: string, error: z.ZodError): string {
  const details = error.issues
    .map((issue) => {
      const fieldPath = issue.path.length > 0 ? issue.path.join(".") : "(root)";
      return `  - Field "${fieldPath}": ${issue.message}`;
    })
    .join("\n");
  return `Content validation failed in /content/${relativePath}:\n${details}`;
}

function readAndValidateJson<T>(relativePath: string, schema: z.ZodSchema<T>): T {
  const fullPath = path.join(CONTENT_ROOT, relativePath);
  if (!fs.existsSync(fullPath)) {
    throw new Error(`Missing required content file: /content/${relativePath}`);
  }

  let parsed: unknown;
  try {
    const raw = fs.readFileSync(fullPath, "utf8");
    parsed = JSON.parse(raw);
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    throw new Error(`Invalid JSON syntax in /content/${relativePath}: ${message}`);
  }

  const result = schema.safeParse(parsed);
  if (!result.success) {
    throw new Error(formatZodError(relativePath, result.error));
  }
  return result.data;
}

function listJsonFiles(relativeDir: string): string[] {
  const fullDir = path.join(CONTENT_ROOT, relativeDir);
  if (!fs.existsSync(fullDir)) {
    throw new Error(`Missing required content directory: /content/${relativeDir}`);
  }
  return fs
    .readdirSync(fullDir)
    .filter((file) => file.endsWith(".json"))
    .sort((a, b) => a.localeCompare(b));
}

export function getSiteContent(): SiteContent {
  return readAndValidateJson("site.json", siteSchema);
}

export function getHomePageContent(): HomePageContent {
  return readAndValidateJson("pages/home.json", homePageSchema);
}

export function getAboutPageContent(): AboutPageContent {
  return readAndValidateJson("pages/about.json", aboutPageSchema);
}

export function getServicesPageContent(): ServicesPageContent {
  return readAndValidateJson("pages/services.json", servicesPageSchema);
}

export function getAdvertisersPageContent(): AdvertisersPageContent {
  return readAndValidateJson("pages/advertisers.json", advertisersPageSchema);
}

export function getPublishersPageContent(): PublishersPageContent {
  return readAndValidateJson("pages/publishers.json", publishersPageSchema);
}

export function getQualityPageContent(): QualityPageContent {
  return readAndValidateJson("pages/quality-compliance.json", qualityPageSchema);
}

export function getVerticalsIndexPageContent(): VerticalsIndexPageContent {
  return readAndValidateJson("pages/verticals-index.json", verticalsIndexPageSchema);
}

export function getContactPageContent(): ContactPageContent {
  return readAndValidateJson("pages/contact.json", contactPageSchema);
}

export function getCaseStudiesPageContent(): CaseStudiesPageContent {
  return readAndValidateJson("pages/case-studies.json", caseStudiesPageSchema);
}

export function getAllVerticals(): VerticalContent[] {
  const files = listJsonFiles("verticals");
  return files
    .map((file) => readAndValidateJson(`verticals/${file}`, verticalSchema))
    .sort((a, b) => {
      const tierRank = (t?: "primary" | "additional") => (t === "primary" ? 0 : 1);
      const diff = tierRank(a.tier) - tierRank(b.tier);
      return diff !== 0 ? diff : a.order - b.order;
    });
}

export function getVerticalBySlug(slug: string): VerticalContent | undefined {
  return getAllVerticals().find((vertical) => vertical.slug === slug);
}

export function getAllPrelanders(): PrelanderContent[] {
  const files = listJsonFiles("prelanders");
  return files.map((file) => readAndValidateJson(`prelanders/${file}`, prelanderSchema));
}

export function getPrelanderBySlug(slug: string): PrelanderContent | undefined {
  return getAllPrelanders().find((item) => item.slug === slug);
}

export function getLegalDocumentSlugs(): string[] {
  const fullDir = path.join(CONTENT_ROOT, "legal");
  if (!fs.existsSync(fullDir)) {
    throw new Error("Missing required content directory: /content/legal");
  }
  return fs
    .readdirSync(fullDir)
    .filter((file) => file.endsWith(".md"))
    .map((file) => file.replace(/\.md$/, ""))
    .sort((a, b) => a.localeCompare(b));
}

export function getLegalDocument(slug: string): { slug: string; title: string; content: string } | null {
  const safeSlug = slug.replace(/[^a-z0-9-]/gi, "");
  const fullPath = path.join(CONTENT_ROOT, "legal", `${safeSlug}.md`);
  if (!fs.existsSync(fullPath)) {
    return null;
  }
  const content = fs.readFileSync(fullPath, "utf8");
  const titleMatch = content.match(/^#\s+(.+)$/m);
  const title = titleMatch?.[1]?.trim() ?? safeSlug.replace(/-/g, " ");
  return { slug: safeSlug, title, content };
}
