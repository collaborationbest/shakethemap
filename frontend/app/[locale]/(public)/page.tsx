import { redirect } from "next/navigation";
import HomePage from "@/components/public/sections/LandingPage/HomePage";
import LandingPageCandidate from "@/components/public/sections/LandingPage/LandingPageCandidate";
import LandingPagePro from "@/components/public/sections/LandingPage/LandingPagePro";
import { getCurrentUserFast } from "@/features/auth/api/auth.server";

type SearchParams = {
  type?: string;
};

export default async function Home({ searchParams }: { searchParams?: SearchParams }) {
  const type = searchParams?.type?.toLowerCase();
  const user = await getCurrentUserFast();
  if (user) {
    redirect("/dashboard");
  }

  switch (type) {
    case "pro":
      return <LandingPagePro />;
    case "candidate":
      return <LandingPageCandidate />;
    default:
      return <HomePage />;
  }
}
