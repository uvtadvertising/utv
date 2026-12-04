import type { Metadata } from "next";
import { LocationView } from "@/components/sections/location-view";

export const metadata: Metadata = {
  title: "Digital Marketing Agency for North Staffordshire | UVT Advertising",
  description:
    "Websites, apps, design, SEO, and ads for businesses across North Staffordshire, including Newcastle-under-Lyme, Kidsgrove, Biddulph, Leek, and Cheadle.",
};

export default function NorthStaffordshirePage() {
  return (
    <LocationView
      page={{
        eyebrow: "NORTH STAFFORDSHIRE",
        headline: "Digital Marketing Agency for North Staffordshire Businesses",
        subheadline:
          "Web development, app development, graphic design, SEO, Google Ads, Meta Ads, and Microsoft Ads — helping businesses across North Staffordshire reach more customers. Fair prices. No compromise on quality.",
        storyHeading: "Helping North Staffordshire Businesses Grow Online",
        story: [
          "From Newcastle-under-Lyme and Kidsgrove to Biddulph, Leek, and Cheadle, we help North Staffordshire businesses get found online and grow.",
          "Based nearby in Stoke-on-Trent, we know the communities, the local market, and the customers businesses want to reach across North Staffordshire and the Staffordshire Moorlands.",
          "Whether you run a local shop, a trades business, a hospitality venue, or a professional service, we can help you build a stronger online presence and bring in more enquiries.",
        ],
        whyHeading: "Why Work With Us in North Staffordshire",
        why: [
          {
            title: "Local to the Area",
            text: "We are based in Stoke-on-Trent, close to the communities we serve. We understand the local market and can meet with you to talk through your goals.",
          },
          {
            title: "Affordable Prices",
            text: "You should not have to pay big-city agency prices to get professional digital marketing. Our rates are fair and clear, with no hidden fees.",
          },
          {
            title: "All Services in One Place",
            text: "Websites, apps, design, SEO, Google Ads, Meta Ads, and Microsoft Ads — all handled by one team, with one point of contact.",
          },
          {
            title: "Focused on Local Growth",
            text: "We help businesses reach customers in Newcastle-under-Lyme, Kidsgrove, Biddulph, Leek, Cheadle, and across the Staffordshire Moorlands.",
          },
        ],
        servicesHeading: "What We Do for North Staffordshire Businesses",
        services: [
          {
            title: "Web Development",
            text: "Fast, mobile-friendly websites designed to build trust and turn visitors into customers.",
          },
          {
            title: "App Development",
            text: "Custom apps, booking systems, and customer portals built around the way your business works.",
          },
          {
            title: "Graphic Design",
            text: "Logos, branding, social media graphics, and print design to help your business stand out.",
          },
          {
            title: "SEO",
            text: "Improve your visibility when local customers search Google for services in North Staffordshire.",
          },
          {
            title: "Google Ads",
            text: "Reach people who are ready to buy with carefully managed local search campaigns.",
          },
          {
            title: "Meta Ads (Facebook & Instagram)",
            text: "Connect with the right people across the area and turn social campaigns into genuine enquiries.",
          },
          {
            title: "Microsoft Ads",
            text: "Reach customers searching on Bing, with campaigns managed to make the most of your budget.",
          },
        ],
        helpHeading: "We Work With Businesses Across North Staffordshire",
        help: [
          "Tradespeople — plumbers, electricians, builders, and joiners",
          "Shops, cafes, and restaurants",
          "Hotels and hospitality businesses",
          "Online stores selling across the UK",
          "Professional services — accountants, solicitors, and consultants",
          "Manufacturers, B2B companies, and startups",
        ],
        helpClose:
          "If your business is in North Staffordshire, we can help you grow online.",
        promiseHeading: "Our Promise to North Staffordshire Businesses",
        promiseClose:
          "We want to be the digital agency local businesses trust and recommend.",
        areasHeading: "Serving Businesses Across North Staffordshire",
        areas:
          "Newcastle-under-Lyme | Kidsgrove | Biddulph | Leek | Cheadle | Staffordshire Moorlands | And surrounding areas",
        ctaHeading: "Let's Grow Your North Staffordshire Business Together",
        ctaText:
          "Get a free, no-obligation quote. Tell us what your business needs, and we will show you how we can help at a price that works for you.",
      }}
    />
  );
}
