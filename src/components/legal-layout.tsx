import type { ReactNode } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { Calendar, FileText } from "lucide-react";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { Badge } from "@/components/ui/badge";

function slugifyHeading(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-");
}

function extractNodeText(node: ReactNode): string {
  if (typeof node === "string" || typeof node === "number") return String(node);
  if (Array.isArray(node)) return node.map(extractNodeText).join("");
  if (node && typeof node === "object" && "props" in node) {
    const props = (node as { props?: { children?: ReactNode } }).props;
    return extractNodeText(props?.children);
  }
  return "";
}

function stripLeadingComment(markdown: string): string {
  return markdown.replace(/^\s*<!--[\s\S]*?-->\s*/m, "");
}

function extractLastUpdated(markdown: string): string | null {
  const match = markdown.match(/\*\*Last Updated:\*\*\s*(.+)$/im);
  return match?.[1]?.trim() ?? null;
}

function extractTocHeadings(markdown: string): Array<{ id: string; text: string }> {
  const headings: Array<{ id: string; text: string }> = [];
  const regex = /^##\s+(.+)$/gm;
  let match: RegExpExecArray | null;
  while ((match = regex.exec(markdown)) !== null) {
    const raw = match[1]?.trim() ?? "";
    const explicitIdMatch = raw.match(/\{#([a-z0-9-]+)\}$/i);
    const cleanText = explicitIdMatch ? raw.replace(/\s*\{#[a-z0-9-]+\}$/i, "").trim() : raw;
    const id = explicitIdMatch?.[1] ?? slugifyHeading(cleanText);
    if (cleanText && id) {
      headings.push({ id, text: cleanText });
    }
  }
  return headings;
}

export function LegalLayout({
  title,
  path,
  markdown,
  homeLabel = "Home",
}: {
  title: string;
  path: string;
  markdown: string;
  homeLabel?: string;
}) {
  const cleanMarkdown = stripLeadingComment(markdown);
  const lastUpdated = extractLastUpdated(cleanMarkdown);
  const toc = extractTocHeadings(cleanMarkdown);

  return (
    <section className="border-b border-[#E2E8F0] bg-white py-14 sm:py-20">
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
        <Breadcrumbs
          items={[
            { name: homeLabel, path: "/" },
            { name: title, path },
          ]}
        />

        {/* Header */}
        <header className="mb-12 max-w-[70ch] border-b border-[#E2E8F0] pb-8">
          <Badge variant="default" className="mb-4">
            <FileText className="h-3.5 w-3.5" aria-hidden="true" />
            Legal Document
          </Badge>
          <h1 className="font-heading text-4xl font-extrabold tracking-tight text-[#0A1F44] sm:text-5xl">
            {title}
          </h1>
          {lastUpdated && (
            <p className="mt-4 inline-flex items-center gap-2 text-sm text-[#64748B]">
              <Calendar className="h-4 w-4 text-[#0B63F6]" aria-hidden="true" />
              <span>Last Updated: {lastUpdated}</span>
            </p>
          )}
        </header>

        <div className="grid gap-12 lg:grid-cols-12">
          {/* Desktop Sticky Table of Contents Sidebar */}
          {toc.length > 0 && (
            <aside className="hidden lg:col-span-4 lg:block">
              <nav
                aria-label="Table of contents"
                className="sticky top-28 rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-6"
              >
                <h2 className="font-heading text-xs font-bold uppercase tracking-wider text-[#0A1F44]">
                  On This Page
                </h2>
                <ul className="mt-4 space-y-2.5 text-sm">
                  {toc.map((item) => (
                    <li key={item.id}>
                      <a
                        href={`#${item.id}`}
                        className="block leading-snug text-[#475569] transition-colors hover:text-[#0B63F6]"
                      >
                        {item.text}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            </aside>
          )}

          {/* Readable 70ch Legal Content Column */}
          <article className="legal-prose max-w-[70ch] lg:col-span-8">
            <ReactMarkdown
              remarkPlugins={[remarkGfm]}
              components={{
                h1: () => null, // Rendered in semantic page header above
                h2: ({ children }) => {
                  const rawText = extractNodeText(children);
                  const explicitIdMatch = rawText.match(/\{#([a-z0-9-]+)\}$/i);
                  const text = explicitIdMatch
                    ? rawText.replace(/\s*\{#[a-z0-9-]+\}$/i, "").trim()
                    : rawText;
                  const id = explicitIdMatch?.[1] ?? slugifyHeading(text);
                  return (
                    <h2 id={id} className="scroll-mt-28">
                      {text}
                    </h2>
                  );
                },
                table: ({ children }) => (
                  <div className="my-6 overflow-x-auto rounded-2xl border border-[#E2E8F0]">
                    <table className="w-full min-w-[540px] border-collapse text-left text-sm">
                      {children}
                    </table>
                  </div>
                ),
                thead: ({ children }) => (
                  <thead className="bg-[#F8FAFC] font-heading text-xs uppercase tracking-wider text-[#0A1F44]">
                    {children}
                  </thead>
                ),
                th: ({ children }) => (
                  <th className="border-b border-[#E2E8F0] px-4 py-3 font-bold">{children}</th>
                ),
                td: ({ children }) => (
                  <td className="border-b border-[#F1F5F9] px-4 py-3 align-top text-[#475569]">
                    {children}
                  </td>
                ),
              }}
            >
              {cleanMarkdown}
            </ReactMarkdown>
          </article>
        </div>
      </div>
    </section>
  );
}
