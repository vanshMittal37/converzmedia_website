import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { JsonLd } from "@/components/json-ld";
import { buildFaqJsonLd } from "@/lib/seo";
import type { FaqItem } from "@/lib/schemas";

export interface FAQAccordionProps {
  items: FaqItem[];
  withJsonLd?: boolean;
  defaultOpenFirst?: boolean;
}

export function FAQAccordion({
  items,
  withJsonLd = true,
  defaultOpenFirst = false,
}: FAQAccordionProps) {
  return (
    <>
      {withJsonLd && <JsonLd data={buildFaqJsonLd(items)} />}
      <Accordion
        type="single"
        collapsible
        defaultValue={defaultOpenFirst && items.length > 0 ? "faq-item-0" : undefined}
        className="space-y-3"
      >
        {items.map((item, idx) => (
          <AccordionItem key={item.question} value={`faq-item-${idx}`}>
            <AccordionTrigger>{item.question}</AccordionTrigger>
            <AccordionContent>{item.answer}</AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </>
  );
}
