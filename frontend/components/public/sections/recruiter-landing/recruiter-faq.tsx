import { useTranslations } from "next-intl";
import { changaOne } from "@/app/[locale]/font";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { faqs } from "../SharedFaqSection";

const RecruiterFAQ = () => {
  const t = useTranslations("Homepage");
  const proFaqs = faqs.filter((f) => f.type.includes("pro"));
  const items = proFaqs.map((f, idx) => ({
    id: `pro-item-${idx + 1}`,
    question: t(f.questionKey),
    answer: t(f.answerKey),
  }));

  return (
    <section className="relative bg-[#F6E4C5]">
      <div className="mx-auto max-w-7xl px-6 py-10 md:py-16">
        <h2
          className={`${changaOne.className} font-[400] text-[40px]`}
          style={{ lineHeight: "110%", letterSpacing: "1%", color: "#0A021D" }}
        >
          {t("SharedFaqSection.title")}
        </h2>

        <Accordion type="multiple" className="mt-6 space-y-4">
          {items.map((f) => (
            <AccordionItem
              key={f.id}
              value={f.id}
              className="overflow-hidden rounded-2xl border border-white/60 bg-white"
            >
              <AccordionTrigger className="rounded-2xl bg-[#F3E1C5] px-4">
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

export default RecruiterFAQ;
