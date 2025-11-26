"use client";

import { ChevronDown, ChevronUp } from "lucide-react";
import { useTranslations } from "next-intl";
import React from "react";
export interface FaqItem {
  id: string;
  questionKey: string;
  answerKey: string;
  type: ("pro" | "candidate")[];
}

export const faqs: FaqItem[] = [
  {
    id: "faq-1",
    questionKey: "SharedFaqSection.faqs.faq-1.question",
    answerKey: "SharedFaqSection.faqs.faq-1.answer",
    type: ["pro"],
  },
  {
    id: "faq-2",
    questionKey: "SharedFaqSection.faqs.faq-2.question",
    answerKey: "SharedFaqSection.faqs.faq-2.answer",
    type: ["pro", "candidate"],
  },
  {
    id: "faq-3",
    questionKey: "SharedFaqSection.faqs.faq-3.question",
    answerKey: "SharedFaqSection.faqs.faq-3.answer",
    type: ["candidate"],
  },
  {
    id: "faq-4",
    questionKey: "SharedFaqSection.faqs.faq-4.question",
    answerKey: "SharedFaqSection.faqs.faq-4.answer",
    type: ["pro", "candidate"],
  },
  {
    id: "faq-5",
    questionKey: "SharedFaqSection.faqs.faq-5.question",
    answerKey: "SharedFaqSection.faqs.faq-5.answer",
    type: ["pro", "candidate"],
  },
  {
    id: "faq-6",
    questionKey: "SharedFaqSection.faqs.faq-6.question",
    answerKey: "SharedFaqSection.faqs.faq-6.answer",
    type: ["pro", "candidate"],
  },
  {
    id: "faq-7",
    questionKey: "SharedFaqSection.faqs.faq-7.question",
    answerKey: "SharedFaqSection.faqs.faq-7.answer",
    type: ["pro", "candidate"],
  },
  {
    id: "faq-8",
    questionKey: "SharedFaqSection.faqs.faq-8.question",
    answerKey: "SharedFaqSection.faqs.faq-8.answer",
    type: ["pro", "candidate"],
  },
  {
    id: "faq-9",
    questionKey: "SharedFaqSection.faqs.faq-9.question",
    answerKey: "SharedFaqSection.faqs.faq-9.answer",
    type: ["pro"],
  },
  {
    id: "faq-10",
    questionKey: "SharedFaqSection.faqs.faq-10.question",
    answerKey: "SharedFaqSection.faqs.faq-10.answer",
    type: ["pro", "candidate"],
  },
  {
    id: "faq-11",
    questionKey: "SharedFaqSection.faqs.faq-11.question",
    answerKey: "SharedFaqSection.faqs.faq-11.answer",
    type: ["candidate"],
  },
  {
    id: "faq-12",
    questionKey: "SharedFaqSection.faqs.faq-12.question",
    answerKey: "SharedFaqSection.faqs.faq-12.answer",
    type: ["candidate"],
  },
];

interface FaqCardProps {
  question: string;
  answer: string;
  questionId: string;
  isOpen: boolean;
  onToggle: (questionId: string) => void;
}

interface FaqSectionProps {
  filterType?: "pro" | "candidate" | "all";
  className?: string;
}

const FaqCard = (props: FaqCardProps) => {
  const { question, answer, questionId, isOpen, onToggle } = props;
  const contentRef = React.useRef<HTMLDivElement>(null);
  const [height, setHeight] = React.useState(0);

  React.useEffect(() => {
    if (isOpen && contentRef.current) {
      setHeight(contentRef.current.scrollHeight);
    } else if (!isOpen && contentRef.current) {
      setHeight(contentRef.current.scrollHeight);
      requestAnimationFrame(() => {
        setHeight(0);
      });
    }
  }, [isOpen]);

  return (
    <div className="flex flex-col border-gray-200 border-b py-3 last:border-b-0 sm:py-4 lg:py-0">
      <button
        type="button"
        onClick={() => onToggle(questionId)}
        className="flex w-full items-center justify-between text-left"
      >
        <div className="texte-important text-sm sm:text-base">{question}</div>
        {isOpen ? (
          <ChevronUp size={20} className="sm:h-6 sm:w-6" />
        ) : (
          <ChevronDown size={20} className="sm:h-6 sm:w-6" />
        )}
      </button>

      <div
        ref={contentRef}
        style={{
          maxHeight: `${height}px`,
          overflow: "hidden",
          transition: "max-height 300ms ease",
        }}
      >
        <div className="pt-3 pb-2 sm:pt-4">
          <p className="texte-normal text-sm leading-relaxed sm:text-base">{answer}</p>
        </div>
      </div>
    </div>
  );
};

export default function SharedFaqSection({ filterType = "all", className = "" }: FaqSectionProps) {
  const [openQuestion, setOpenQuestion] = React.useState<string | null>(null);
  const t = useTranslations("Homepage");

  const toggleQuestion = (questionId: string) => {
    setOpenQuestion((prev) => (prev === questionId ? null : questionId));
  };

  const filteredFaqs =
    filterType === "all" ? faqs : faqs.filter((faq) => faq.type.includes(filterType));

  return (
    <section className={`py-8 lg:py-16 ${className}`} style={{ backgroundColor: "transparent" }}>
      <div className="mx-auto max-w-4xl px-4">
        <div className="mb-8 text-center sm:mb-12">
          <h2 className="title-section text-2xl sm:text-3xl md:text-4xl lg:text-5xl">
            {t("SharedFaqSection.title")}
          </h2>
        </div>

        {/* Desktop Layout */}
        <div className="hidden lg:grid lg:gap-12">
          {filteredFaqs.map((faq, _index) => (
            <FaqCard
              key={`desktop-${faq.id}`}
              question={t(faq.questionKey)}
              answer={t(faq.answerKey)}
              questionId={`desktop-${faq.id}`}
              isOpen={openQuestion === `desktop-${faq.id}`}
              onToggle={toggleQuestion}
            />
          ))}
        </div>

        {/* Mobile Layout */}
        <div className="mx-auto max-w-md lg:hidden">
          {filteredFaqs.map((faq, _index) => (
            <FaqCard
              key={`mobile-${faq.id}`}
              question={t(faq.questionKey)}
              answer={t(faq.answerKey)}
              questionId={`mobile-${faq.id}`}
              isOpen={openQuestion === `mobile-${faq.id}`}
              onToggle={toggleQuestion}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
