import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { FadeUp } from "@/components/motion";
import { JsonLd } from "@/components/json-ld";
import { SectionHeader } from "@/components/section-header";
import { buildFaqJsonLd } from "@/lib/seo";
import type { FaqItem } from "@/lib/schemas";

export function FaqSection({
  eyebrow,
  title,
  items,
  surface = "white",
}: {
  eyebrow: string;
  title: string;
  items: FaqItem[];
  surface?: "white" | "alt";
}) {
  return (
    <section
      className={
        surface === "alt"
          ? "border-t border-[#E2E8F0] bg-[#F8FAFC] py-20"
          : "border-t border-[#E2E8F0] bg-white py-20"
      }
    >
      <JsonLd data={buildFaqJsonLd(items)} />
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4">
            <FadeUp>
              <SectionHeader eyebrow={eyebrow} title={title} />
            </FadeUp>
          </div>
          <div className="lg:col-span-8">
            <FadeUp delay={0.08}>
              <Accordion type="single" collapsible className="space-y-3">
                {items.map((item, idx) => (
                  <AccordionItem key={item.question} value={`faq-${idx}`}>
                    <AccordionTrigger>{item.question}</AccordionTrigger>
                    <AccordionContent>{item.answer}</AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </FadeUp>
          </div>
        </div>
      </div>
    </section>
  );
}
