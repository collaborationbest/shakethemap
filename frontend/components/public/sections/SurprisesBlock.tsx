"use client";

import { useTranslations } from "next-intl";

interface SurprisesBlockProps {
  userType: "employee" | "employer";
}

export default function SurprisesBlock({ userType }: SurprisesBlockProps) {
  const t = useTranslations("Homepage.SurprisesBlock");

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-gray-50 via-white to-gray-50 px-4 py-20 md:py-32">
      {/* Decorative Background */}
      <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-5"></div>

      <div className="relative z-10 mx-auto max-w-6xl">
        {/* Main Title */}
        <div className="mb-16 text-center">
          <h2
            className="sous-titre bg-gradient-to-r from-yellow-600 via-orange-600 to-red-600 bg-clip-text text-transparent leading-tight"
            style={{
              fontSize: "clamp(2rem, 5vw, 3.5rem)",
              fontWeight: 700,
              lineHeight: "110%",
            }}
          >
            {t("title")}
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          {/* Candidates Card */}
          <div
            className={`group relative ${
              userType === "employee" ? "scale-105" : ""
            } transition-all duration-300`}
          >
            <div
              className={`rounded-3xl bg-gradient-to-br from-yellow-400 to-orange-500 p-1 shadow-2xl ${
                userType === "employee" ? "ring-4 ring-yellow-400 ring-offset-4" : ""
              } transform transition-all duration-300 hover:scale-105`}
            >
              <div className="h-full space-y-6 rounded-3xl bg-white p-8">
                <div className="flex items-center gap-4">
                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-yellow-400 to-orange-500 text-3xl shadow-lg">
                    🎁
                  </div>
                  <h3 className="bg-gradient-to-r from-yellow-600 to-orange-600 bg-clip-text font-bold text-3xl text-transparent">
                    {t("candidates_title")}
                  </h3>
                </div>

                <p
                  className="texte-normal text-gray-700"
                  style={{ fontSize: "1.125rem", lineHeight: "160%" }}
                >
                  {t("candidates_description")}
                </p>

                <div className="rounded-xl border-2 border-yellow-300 bg-gradient-to-r from-yellow-50 to-orange-50 p-4">
                  <p
                    className="texte-important flex items-start gap-2 text-gray-800 italic"
                    style={{ fontSize: "1rem" }}
                  >
                    <span className="flex-shrink-0 text-2xl">💡</span>
                    <span>{t("candidates_hint")}</span>
                  </p>
                </div>

                {userType === "employee" && (
                  <div className="-top-4 -right-4 absolute animate-bounce rounded-full bg-gradient-to-r from-yellow-400 to-orange-500 px-4 py-2 font-bold text-sm text-white shadow-lg">
                    {t("for_you_badge")} 🎉
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Employers Card */}
          <div
            className={`group relative ${
              userType === "employer" ? "scale-105" : ""
            } transition-all duration-300`}
          >
            <div
              className={`rounded-3xl bg-gradient-to-br from-blue-500 to-purple-600 p-1 shadow-2xl ${
                userType === "employer" ? "ring-4 ring-blue-400 ring-offset-4" : ""
              } transform transition-all duration-300 hover:scale-105`}
            >
              <div className="h-full space-y-6 rounded-3xl bg-white p-8">
                <div className="flex items-center gap-4">
                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500 to-purple-600 text-3xl shadow-lg">
                    🏆
                  </div>
                  <h3 className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text font-bold text-3xl text-transparent">
                    {t("employers_title")}
                  </h3>
                </div>

                <p
                  className="texte-normal text-gray-700"
                  style={{ fontSize: "1.125rem", lineHeight: "160%" }}
                >
                  {t("employers_description")}
                </p>

                <div className="rounded-xl border-2 border-blue-300 bg-gradient-to-r from-blue-50 to-purple-50 p-4">
                  <p className="text-center font-bold text-blue-800 text-lg">
                    🥇 {t("employers_winners")}
                  </p>
                </div>

                {userType === "employer" && (
                  <div className="-top-4 -right-4 absolute animate-bounce rounded-full bg-gradient-to-r from-blue-500 to-purple-600 px-4 py-2 font-bold text-sm text-white shadow-lg">
                    {t("for_you_badge")} 🎉
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes bounce {
          0%,
          100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-10px);
          }
        }
        .animate-bounce {
          animation: bounce 2s infinite;
        }
      `}</style>
    </section>
  );
}
