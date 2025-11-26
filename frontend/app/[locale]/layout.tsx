import type { Metadata } from "next";
import "@fontsource/changa-one";
import "@fontsource/barlow";
import "./globals.css";
import { AuthProvider } from "@/features/auth/hooks/useAuth";
import "leaflet/dist/leaflet.css"; // ✅ Ici c'est pris en charge
import { NextIntlClientProvider } from "next-intl";
import { Toaster } from "@/components/ui/toaster";
import { ProfileProvider } from "@/features/profile/hooks/useProfile";
import { RecruiterProvider } from "@/features/recruiter/hooks/useRecruiter";
export const metadata: Metadata = {
  title: "ShakeTheMap",
  description: "ShakeTheMap - application",
};

type Props = {
  children: React.ReactNode;
};

export default function RootLayout({ children }: Props) {
  // Ensure that the incoming `locale` is valid

  return (
    <html lang="en">
      <body
        style={{
          backgroundImage: "url(/background-image.jpg)",
          backgroundSize: "100% auto",
          backgroundPosition: "top",
          backgroundRepeat: "repeat-y",
          backgroundAttachment: "scroll",
          opacity: 1,
        }}
      >
        <NextIntlClientProvider>
          <div
            style={{
              backgroundColor: "rgba(255, 255, 255, 0.75)",
              minHeight: "100vh",
            }}
          >
            <AuthProvider>
              <ProfileProvider>
                <RecruiterProvider>
                  {children}
                  <Toaster />
                </RecruiterProvider>
              </ProfileProvider>
            </AuthProvider>
          </div>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
