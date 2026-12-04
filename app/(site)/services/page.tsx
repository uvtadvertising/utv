import type { Metadata } from "next";
import { ServicesPageView } from "@/components/sections/services-page-view";

export const metadata: Metadata = {
  title: "Services | UVT Advertising",
  description:
    "Website, UI/UX and graphic design, SEO, Google Ads, Meta Ads, paid social and Microsoft Ads for Staffordshire businesses.",
};

export default function ServicesPage() {
  return <ServicesPageView />;
}
