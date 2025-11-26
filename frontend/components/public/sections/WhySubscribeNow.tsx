"use client";

import { useTranslations } from "next-intl";

export default function WhySubscribeNow() {
  const t = useTranslations("Homepage.WhySubscribeNow");

  const reasons = [
    {
      icon: "🚀",
      emoji: "🎯",
      text: t("reason_1"),
      color: "from-blue-500 to-cyan-500",
      bgColor: "from-blue-50 to-cyan-50",
    },
    {
      icon: "📢",
      emoji: "⏰",
      text: t("reason_2"),
      color: "from-purple-500 to-pink-500",
      bgColor: "from-purple-50 to-pink-50",
    },
    {
      icon: "🎨",
      emoji: "🎁",
      text: t("reason_3"),
      color: "from-yellow-500 to-orange-500",
      bgColor: "from-yellow-50 to-orange-50",
    },
  ];

  return (
    <section className="relative overflow-hidden bg-white px-4 py-20 md:py-32">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-5"></div>

      <div className="relative z-10 mx-auto max-w-5xl">
        {/* Title */}
        <div className="mb-16 text-center">
          <h2
            className="sous-titre bg-gradient-to-r from-gray-900 via-gray-700 to-gray-900 bg-clip-text text-transparent leading-tight"
            style={{
              fontSize: "clamp(2rem, 5vw, 3.5rem)",
              fontWeight: 700,
              lineHeight: "110%",
            }}
          >
            {t("title")}
          </h2>
        </div>

        {/* Reasons List */}
        <div className="space-y-6">
          {reasons.map((reason, index) => (
            <div
              key={index}
              className="group transform transition-all duration-300 hover:scale-105"
              style={{
                animation: `slideIn 0.6s ease-out ${index * 0.15}s both`,
              }}
            >
              <div
                className={`bg-gradient-to-r ${reason.color} rounded-2xl p-1 shadow-lg transition-all duration-300 hover:shadow-2xl`}
              >
                <div className="flex items-center gap-6 rounded-2xl bg-white p-6">
                  {/* Icon Circle */}
                  <div
                    className={`h-20 w-20 flex-shrink-0 bg-gradient-to-br ${reason.color} flex transform items-center justify-center rounded-2xl text-4xl shadow-lg transition-transform duration-300 group-hover:rotate-12`}
                  >
                    {reason.icon}
                  </div>

                  {/* Text Content */}
                  <div className="flex-1">
                    <p
                      className="texte-normal font-medium text-gray-800"
                      style={{
                        fontSize: "clamp(1.125rem, 2vw, 1.375rem)",
                        lineHeight: "150%",
                      }}
                    >
                      {reason.text}
                    </p>
                  </div>

                  {/* Decorative Emoji */}
                  <div className="flex-shrink-0 text-5xl opacity-20 transition-all duration-300 group-hover:scale-125 group-hover:opacity-100">
                    {reason.emoji}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Call to Action Hint */}
        <div className="mt-12 text-center">
          <p className="flex items-center justify-center gap-2 text-gray-600 text-lg">
            <span className="animate-bounce text-2xl">👇</span>
            <span className="font-semibold">{t("cta_text")}</span>
            <span className="animation-delay-200 animate-bounce text-2xl">👇</span>
          </p>
        </div>
      </div>

      <style jsx>{`
        @keyframes slideIn {
          from {
            opacity: 0;
            transform: translateX(-30px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
        .animation-delay-200 {
          animation-delay: 0.2s;
        }
      `}</style>
    </section>
  );
}
