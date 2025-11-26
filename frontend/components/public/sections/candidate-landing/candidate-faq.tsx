import { useTranslations } from "next-intl";
import { changaOne } from "@/app/[locale]/font";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const CandidateFAQSection = () => {
  const t = useTranslations("Homepage.SharedFaqSection");
  const faqKeys = Array.from({ length: 6 }).map((_, i) => `faqs.faq-${i + 1}`);
  const faqs = faqKeys.map((key, idx) => ({
    id: `item-${idx + 1}`,
    question: t(`${key}.question`),
    answer: t(`${key}.answer`),
  }));

  return (
    <section className="relative bg-[#CFE7E6]">
      <div className="mx-auto max-w-7xl px-6 py-10 md:py-16">
        <h2
          className={`${changaOne.className} font-[400] text-[40px]`}
          style={{ lineHeight: "110%", letterSpacing: "1%", color: "#0A021D" }}
        >
          {t("title")}
        </h2>

        <Accordion type="multiple" className="mt-6 space-y-4">
          {faqs.map((f) => (
            <AccordionItem
              key={f.id}
              value={f.id}
              className="overflow-hidden rounded-2xl border border-white/60 bg-white"
            >
              <AccordionTrigger className="rounded-2xl bg-[#CBE5E6] px-4">
                <span className="text-left font-medium text-[#0A021D] text-[16px] md:text-[18px]">
                  {f.question}
                </span>
              </AccordionTrigger>
              <AccordionContent className="px-4">
                <div className="rounded-xl pt-4 text-[#24323A]">{f.answer}</div>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
};

export default CandidateFAQSection;
