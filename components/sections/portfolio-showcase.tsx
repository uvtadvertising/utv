import Image from "next/image";
import Link from "next/link";
import { ArrowIcon } from "@/components/icons/arrow";

const featuredResults = [
  {
    value: "82.9K",
    label: "Google Search clicks",
    change: "+110%",
    context: "from 39.4K",
  },
  {
    value: "4.11M",
    label: "Search impressions",
    change: "+68%",
    context: "from 2.44M",
  },
  {
    value: "2,635",
    label: "Ranking keywords",
    change: "+288%",
    context: "from 680",
  },
  {
    value: "21.5K",
    label: "AI Overview clicks",
    change: "65x growth",
    context: "from 328",
  },
];

export function PortfolioShowcase() {
  return (
    <section
      id="featured-case-study"
      className="relative overflow-hidden bg-[#f4f7fc] pt-16 pb-8 sm:pt-20 sm:pb-10 lg:pt-24 lg:pb-12"
    >
      <div className="pointer-events-none absolute -right-36 top-0 size-[460px] rounded-full bg-[#347fff]/[0.07] blur-[120px]" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-16">
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-2 text-[10px] font-bold tracking-[0.16em] text-[#2869d8]">
              <span className="size-1.5 rounded-full bg-[#49a88d]" />
              FEATURED CASE STUDY
            </p>
            <h2 className="mt-3 text-3xl font-extrabold leading-tight tracking-[-0.05em] text-[#10213a] sm:text-4xl">
              SEO growth, backed by search data.
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#68778d] sm:text-base">
              A six-month look at organic search and AI Overview visibility,
              measured with Search Console and Ahrefs.
            </p>
          </div>

          <Link
            href="/work"
            className="inline-flex w-fit shrink-0 items-center gap-2 text-sm font-bold text-[#10213a] transition-colors hover:text-[#2869d8]"
          >
            Browse all case studies
            <ArrowIcon className="size-4" />
          </Link>
        </div>

        <article className="mt-8 overflow-hidden rounded-[26px] border border-[#dce4ef] bg-[#0b1c34] text-white shadow-[0_24px_70px_rgba(16,33,58,0.12)] sm:mt-10 sm:rounded-[30px]">
          <div className="grid lg:grid-cols-[0.92fr_1.08fr]">
            <figure className="bg-[#eaf0f8] p-3 sm:p-5 lg:p-6">
              <Image
                src="/images/seo-case-study/seo-results-overview.png"
                alt="SEO case study overview with verified search, AI Overview and keyword results"
                width={593}
                height={648}
                sizes="(min-width: 1024px) 42vw, 100vw"
                className="h-auto w-full rounded-2xl shadow-[0_14px_36px_rgba(16,33,58,0.12)]"
              />
              <figcaption className="px-2 pt-3 text-[10px] font-medium text-[#68778d]">
                Six-month comparison · Search Console and Ahrefs
              </figcaption>
            </figure>

            <div className="flex flex-col p-6 sm:p-8 lg:p-10">
              <p className="text-[9px] font-bold tracking-[0.15em] text-[#91bcff]">
                ORGANIC SEARCH &amp; AI VISIBILITY
              </p>
              <h3 className="mt-3 max-w-xl text-2xl font-extrabold leading-tight tracking-[-0.045em] sm:text-3xl">
                More search visibility. More ways to be found.
              </h3>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-white/60">
                The featured SEO work improved clicks, impressions and keyword
                coverage while building visibility in Google AI Overviews.
              </p>

              <div className="mt-7 grid grid-cols-2 gap-3">
                {featuredResults.map((result, index) => (
                  <div
                    key={result.label}
                    className={`rounded-2xl border p-4 sm:p-5 ${
                      index === 0
                        ? "border-[#347fff]/35 bg-[#347fff]/[0.14]"
                        : "border-white/10 bg-white/[0.045]"
                    }`}
                  >
                    <p className="text-[10px] leading-relaxed text-white/55 sm:text-xs">
                      {result.label}
                    </p>
                    <div className="mt-2 flex flex-wrap items-baseline gap-x-2 gap-y-1">
                      <span className="text-2xl font-extrabold tracking-[-0.05em] sm:text-3xl">
                        {result.value}
                      </span>
                      <span className="text-[10px] font-bold text-[#67d7ab]">
                        {result.change}
                      </span>
                    </div>
                    <p className="mt-1 text-[9px] text-white/40">
                      {result.context}
                    </p>
                  </div>
                ))}
              </div>

              <Link
                href="/services/seo"
                className="mt-7 inline-flex w-fit items-center gap-2 rounded-xl bg-white px-4 py-3 text-xs font-bold text-[#10213a] transition-colors hover:bg-[#eaf2ff]"
              >
                View the SEO case study
                <ArrowIcon className="size-3.5" />
              </Link>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
