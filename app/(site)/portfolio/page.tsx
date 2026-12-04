import type { Metadata } from "next";
import Link from "next/link";
import { ArrowIcon } from "@/components/icons/arrow";
import { PortfolioExpertise } from "@/components/sections/portfolio-expertise";
import { PortfolioShowcase } from "@/components/sections/portfolio-showcase";

export const metadata: Metadata = {
  title: "Portfolio | UVT Advertising",
  description:
    "Explore selected SEO, website design, user experience, and paid campaign work from UVT Advertising.",
};

export default function PortfolioPage() {
  return (
    <>
      <section className="relative isolate overflow-hidden bg-background text-white">
        <div className="pointer-events-none absolute -right-32 -top-36 size-[620px] rounded-full bg-[#347fff]/20 blur-[150px]" />
        <div className="pointer-events-none absolute -bottom-48 left-[-10%] size-[500px] rounded-full bg-[#49a88d]/10 blur-[130px]" />

        <div className="relative mx-auto max-w-7xl px-5 pb-16 pt-28 sm:px-8 sm:pb-20 sm:pt-32 lg:px-16">
          <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
            <div className="max-w-2xl">
              <p className="inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-2 text-[10px] font-bold tracking-[0.15em] text-[#b8c8df]">
                <span className="size-1.5 rounded-full bg-[#49a88d]" />
                SELECTED WORK &amp; VERIFIED RESULTS
              </p>

              <h1 className="mt-7 text-[clamp(2.8rem,6.6vw,5.25rem)] font-semibold leading-[0.98] tracking-[-0.065em]">
                Better digital
                <span className="block text-[#9fc5ff]">experiences.</span>
                <span className="mt-2 block">
                  Measurable <span className="text-[#53c6a0]">growth.</span>
                </span>
              </h1>

              <p className="mt-6 max-w-xl text-sm leading-[1.8] text-[#adbbcf] sm:text-base">
                Explore selected work across search, design, websites and paid
                campaigns—with a closer look at verified SEO results.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Link
                  href="#featured-case-study"
                  className="inline-flex items-center justify-center gap-2.5 rounded-xl bg-[#347fff] px-5 py-3.5 text-sm font-bold text-white shadow-[0_12px_28px_rgba(52,127,255,0.25)] transition-colors hover:bg-[#4b8dff]"
                >
                  See the featured case study
                  <ArrowIcon className="size-4" />
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-2.5 rounded-xl border border-white/15 bg-white/[0.04] px-5 py-3.5 text-sm font-semibold text-white transition-colors hover:border-white/30 hover:bg-white/[0.08]"
                >
                  Start a project
                  <ArrowIcon className="size-4" />
                </Link>
              </div>

              <div className="mt-8 flex flex-wrap gap-2">
                {["SEO & AI search", "Web & product design", "Paid campaigns"].map(
                  (service) => (
                    <span
                      key={service}
                      className="rounded-full border border-white/10 bg-white/[0.035] px-3 py-1.5 text-[10px] font-medium text-[#c2cee0]"
                    >
                      {service}
                    </span>
                  ),
                )}
              </div>
            </div>

            <div className="relative mx-auto w-full max-w-[530px]">
              <div className="absolute -inset-4 rounded-[34px] bg-gradient-to-br from-[#347fff]/15 to-[#49a88d]/10 blur-2xl" />
              <div className="relative rounded-[28px] border border-white/10 bg-[#0c213d]/90 p-5 shadow-[0_28px_90px_rgba(0,0,0,0.32)] sm:p-7">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-[9px] font-bold tracking-[0.17em] text-[#82afff]">
                      A CONNECTED GROWTH JOURNEY
                    </p>
                    <h2 className="mt-2 text-lg font-semibold tracking-tight text-white sm:text-xl">
                      From first search to next step.
                    </h2>
                  </div>
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-full border border-[#49a88d]/30 bg-[#49a88d]/10 text-[#65d7ad]">
                    <svg viewBox="0 0 24 24" className="size-5" fill="none" aria-hidden="true">
                      <path d="M4 17.5 9.1 12l3.3 3.2L20 7.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                      <path d="M14.8 7.5H20v5.2" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </span>
                </div>

                <div className="mt-7 space-y-3">
                  {[
                    ["01", "Get discovered", "SEO, content & paid search", "#347fff"],
                    ["02", "Build confidence", "Useful journeys & clear design", "#49a88d"],
                    ["03", "Make the next step easy", "Focused pages & better follow-up", "#a58bff"],
                  ].map(([number, title, detail, color]) => (
                    <div
                      key={number}
                      className="flex items-center gap-3 rounded-2xl border border-white/[0.07] bg-white/[0.035] p-3.5 sm:gap-4 sm:p-4"
                    >
                      <span
                        className="flex size-10 shrink-0 items-center justify-center rounded-xl text-xs font-bold"
                        style={{ backgroundColor: `${color}22`, color }}
                      >
                        {number}
                      </span>
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-white">{title}</p>
                        <p className="mt-1 text-[10px] leading-relaxed text-[#9eacc1] sm:text-xs">
                          {detail}
                        </p>
                      </div>
                      <span
                        className="ml-auto size-1.5 shrink-0 rounded-full"
                        style={{ backgroundColor: color }}
                      />
                    </div>
                  ))}
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-white/[0.08] pt-4 text-[9px] font-semibold tracking-[0.13em] text-[#8191aa]">
                  <span>STRATEGY</span>
                  <span className="h-px flex-1 bg-white/10 mx-3" />
                  <span>EXPERIENCE</span>
                  <span className="h-px flex-1 bg-white/10 mx-3" />
                  <span>GROWTH</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <PortfolioShowcase />
      <PortfolioExpertise />
    </>
  );
}
