import Image from "next/image";
import Link from "next/link";
import { ArrowIcon } from "@/components/icons/arrow";

const reportImages = {
  overview: "/images/seo-case-study/seo-results-overview.png",
  organic: "/images/seo-case-study/organic-search-growth.png",
  aiOverview: "/images/seo-case-study/ai-overview-citations.png",
  keywords: "/images/seo-case-study/keyword-rankings.png",
  clients: "/images/seo-case-study/client-websites-seo-system.png",
  audit: "/images/seo-case-study/seo-audit-call-to-action.png",
};

const resultMetrics = [
  { label: "Google Search clicks", value: "82.9K", change: "+110%", context: "from 39.4K" },
  { label: "Search impressions", value: "4.11M", change: "+68%", context: "from 2.44M" },
  { label: "Average position", value: "5.9", change: "Improved", context: "from 8.1" },
  { label: "Click-through rate", value: "2%", change: "+25%", context: "from 1.6%" },
  { label: "AI Overview clicks", value: "21.5K", change: "65x growth", context: "from 328" },
  { label: "AI impressions", value: "1.06M", change: "65x growth", context: "from 17.4K" },
  { label: "Ranking keywords", value: "2,635", change: "+288%", context: "from 680" },
  { label: "Keywords in top 3", value: "1,191", change: "7.7x growth", context: "from 155" },
];

const seoServices = [
  {
    title: "Technical SEO",
    description: "Site speed, crawlability, indexing, schema markup and Core Web Vitals.",
  },
  {
    title: "Keyword & market research",
    description: "Find the searches that matter to your customers and your business goals.",
  },
  {
    title: "Content & topical authority",
    description: "Build useful, relevant pages that establish your expertise in the right topics.",
  },
  {
    title: "AI Overview visibility",
    description: "Structure clear, trustworthy content for Google AI Overviews and AI search.",
  },
  {
    title: "Link building & authority",
    description: "Earn relevant links and build a stronger, safer digital reputation.",
  },
  {
    title: "Local SEO",
    description: "Improve Google Business Profile, local landing pages and map visibility.",
  },
];

const seoProcess = [
  { number: "01", name: "Audit", text: "Review your technical, content and competitor landscape." },
  { number: "02", name: "Strategy", text: "Prioritise opportunities around your customers and goals." },
  { number: "03", name: "Execution", text: "Ship technical fixes, useful pages and authority building." },
  { number: "04", name: "Reporting", text: "Track search visibility, qualified traffic and progress." },
];

type SeoReportImageProps = {
  src: string;
  alt: string;
  width: number;
  height: number;
  caption?: string;
  priority?: boolean;
};

function SeoReportImage({
  src,
  alt,
  width,
  height,
  caption,
  priority = false,
}: SeoReportImageProps) {
  return (
    <figure className="overflow-hidden rounded-2xl border border-[#dce5f2] bg-white shadow-[0_14px_38px_rgba(27,56,104,0.11)]">
      <Image
        src={src}
        alt={alt}
        width={width}
        height={height}
        priority={priority}
        sizes="(min-width: 1024px) 50vw, 100vw"
        className="h-auto w-full"
      />
      {caption ? (
        <figcaption className="border-t border-[#e6edf7] px-4 py-3 text-xs leading-relaxed text-[#70809a] sm:px-5">
          {caption}
        </figcaption>
      ) : null}
    </figure>
  );
}

export function SeoCaseStudyDetail() {
  return (
    <div className="bg-[#f4f7fc] text-[#10234b]">
      <section className="relative isolate overflow-hidden">
        <div className="pointer-events-none absolute -right-32 -top-32 size-[520px] rounded-full bg-[#dcecff] blur-[110px]" />
        <div className="relative mx-auto max-w-7xl px-5 pb-14 pt-28 sm:px-8 sm:pb-16 sm:pt-32 lg:px-16 lg:pb-20">
          <Link
            href="/portfolio"
            className="inline-flex items-center gap-2 text-sm font-medium text-[#687b99] transition-colors hover:text-[#1765df]"
          >
            <ArrowIcon className="size-3.5 rotate-180" />
            Back to portfolio
          </Link>

          <div className="mt-8 grid items-center gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12">
            <div className="min-w-0">
              <p className="inline-flex items-center gap-2 rounded-full border border-[#d8e6ff] bg-white/80 px-3 py-1.5 text-[9px] font-bold tracking-[0.13em] text-[#1765df]">
                <span className="size-1.5 rounded-full bg-[#36bd80]" />
                VERIFIED SEARCH CONSOLE &amp; AHREFS DATA
              </p>
              <h1 className="mt-5 text-[clamp(2.5rem,5vw,4rem)] font-extrabold leading-[1.04] tracking-[-0.06em] text-[#10234b]">
                SEO That Ranks on Google and Earns{" "}
                <span className="text-[#1765df]">AI Citations</span>
              </h1>
              <p className="mt-5 max-w-xl text-sm leading-relaxed text-[#687b99] sm:text-base">
                UVT Advertising helps brands grow organic visibility in
                traditional search and earn citations in Google AI Overviews
                and leading AI search engines.
              </p>

              <div className="mt-7 flex flex-wrap gap-3">
                <Link
                  href="#results"
                  className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#1553c5] to-[#3187ff] px-5 py-2.5 text-xs font-bold text-white shadow-[0_8px_20px_rgba(23,101,223,0.24)] transition-transform hover:-translate-y-0.5"
                >
                  View results
                  <ArrowIcon className="size-3" />
                </Link>
                <Link
                  href="#websites"
                  className="inline-flex items-center gap-2 rounded-full border border-[#d4deed] bg-white px-5 py-2.5 text-xs font-bold text-[#10234b] transition-colors hover:border-[#1765df]/40 hover:text-[#1765df]"
                >
                  Client websites
                </Link>
              </div>

              <div className="mt-7 flex flex-wrap gap-x-5 gap-y-2 text-[10px] font-medium text-[#526887]">
                {["Technical SEO", "Content & topical authority", "AI Overview optimisation"].map((item) => (
                  <span key={item} className="inline-flex items-center gap-1.5">
                    <span className="text-[#1765df]" aria-hidden="true">✓</span>
                    {item}
                  </span>
                ))}
              </div>
            </div>

            <SeoReportImage
              src={reportImages.overview}
              alt="SEO results overview showing search clicks, impressions, average position, AI Overview visibility, and ranking keywords"
              width={593}
              height={648}
              caption="Featured case study · Search Console and Ahrefs results"
              priority
            />
          </div>
        </div>
      </section>

      <section id="results" className="scroll-mt-24 border-y border-[#dbe5f2] bg-[#f7f9fd] py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-16">
          <div className="max-w-2xl">
            <p className="text-[9px] font-bold tracking-[0.16em] text-[#1765df]">
              FEATURED CASE STUDY
            </p>
            <h2 className="mt-2 text-3xl font-extrabold tracking-[-0.045em] text-[#10234b] sm:text-4xl">
              Results at a glance
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#70809a]">
              Six-month search performance alongside AI Overview and keyword
              visibility growth, as shown in the supplied report.
            </p>
          </div>

          <div className="mt-7 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {resultMetrics.map((metric, index) => (
              <article
                key={metric.label}
                className={`rounded-xl border border-[#dce5f2] border-t-[3px] bg-white p-4 shadow-[0_8px_22px_rgba(30,60,110,0.06)] ${
                  index === 0 || index === 4
                    ? "border-t-[#1765df] bg-gradient-to-br from-[#104cb3] to-[#277df2] text-white"
                    : "border-t-[#3187ff] text-[#10234b]"
                }`}
              >
                <p className={`text-[10px] font-medium ${index === 0 || index === 4 ? "text-white/75" : "text-[#657893]"}`}>
                  {metric.label}
                </p>
                <p className="mt-2 text-[25px] font-extrabold leading-none tracking-[-0.045em]">
                  {metric.value}
                </p>
                <div className="mt-3 flex flex-wrap items-center gap-2">
                  <span
                    className={`rounded-full px-2 py-1 text-[9px] font-bold ${
                      index === 0 || index === 4
                        ? "bg-white/15 text-white"
                        : "bg-[#e9f8f0] text-[#218754]"
                    }`}
                  >
                    {metric.change}
                  </span>
                  <span className={`text-[9px] ${index === 0 || index === 4 ? "text-white/65" : "text-[#8090a7]"}`}>
                    {metric.context}
                  </span>
                </div>
              </article>
            ))}
          </div>
          <p className="mt-4 text-[10px] leading-relaxed text-[#8996aa]">
            Sources: Google Search Console (June to November 2026) and Ahrefs
            Site Explorer (June to December 2026). Percentage changes are
            calculated from the figures shown in the supplied screenshots.
          </p>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-9 px-5 sm:px-8 lg:grid-cols-[0.75fr_1.25fr] lg:gap-12 lg:px-16">
          <div>
            <p className="text-[9px] font-bold tracking-[0.16em] text-[#1765df]">
              01. GOOGLE SEARCH
            </p>
            <h2 className="mt-3 text-3xl font-extrabold leading-tight tracking-[-0.045em] text-[#10234b] sm:text-4xl">
              Organic clicks more than doubled
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#687b99]">
              Daily clicks grew from around 250 to more than 600, and daily
              impressions reached 30K. The comparison shows steady growth
              through the period, even during quieter weeks.
            </p>
            <div className="mt-6 grid grid-cols-2 gap-3">
              {[
                ["82.9K", "Search clicks"],
                ["4.11M", "Impressions"],
                ["5.9", "Average position"],
                ["2%", "Click-through rate"],
              ].map(([value, label]) => (
                <div key={label} className="rounded-xl border border-[#dce5f2] bg-white p-4">
                  <p className="text-xl font-extrabold tracking-tight text-[#1765df]">{value}</p>
                  <p className="mt-1 text-[10px] font-medium text-[#71819a]">{label}</p>
                </div>
              ))}
            </div>
          </div>

          <SeoReportImage
            src={reportImages.organic}
            alt="Google Search Console report screenshot showing organic clicks and impressions increasing over six months"
            width={591}
            height={742}
            caption="Google Search Console · six-month comparison and recent performance"
          />
        </div>
      </section>

      <section className="overflow-hidden bg-[#10275e] py-16 text-white sm:py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-9 px-5 sm:px-8 lg:grid-cols-[0.75fr_1.25fr] lg:gap-12 lg:px-16">
          <div>
            <p className="text-[9px] font-bold tracking-[0.16em] text-[#80baff]">
              02. AI OVERVIEW CITATIONS
            </p>
            <h2 className="mt-3 text-3xl font-extrabold leading-tight tracking-[-0.045em] sm:text-4xl">
              Cited by Google AI, not just ranked
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-white/70">
              We structure and optimise content so AI Overviews can select it
              as a useful source, helping qualified visitors discover the
              business through new search experiences.
            </p>
            <div className="mt-6 rounded-2xl border border-white/10 bg-white/[0.06] p-5">
              <p className="text-[54px] font-extrabold leading-none tracking-[-0.065em] text-[#8ac0ff]">
                65x
              </p>
              <p className="mt-2 max-w-xs text-xs leading-relaxed text-white/65">
                AI Overview clicks grew from 328 to 21.5K in the reported period.
              </p>
              <div className="mt-5 grid grid-cols-2 gap-3 border-t border-white/10 pt-4">
                <div>
                  <p className="text-lg font-bold">21.5K</p>
                  <p className="text-[10px] text-white/55">AI Overview clicks</p>
                </div>
                <div>
                  <p className="text-lg font-bold">1.06M</p>
                  <p className="text-[10px] text-white/55">AI impressions</p>
                </div>
              </div>
            </div>
          </div>

          <SeoReportImage
            src={reportImages.aiOverview}
            alt="Google Search Console AI Overview report showing AI clicks growing from 328 to 21.5 thousand and impressions from 17.4 thousand to 1.06 million"
            width={591}
            height={752}
            caption="Google Search Console · AI Overview performance"
          />
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-9 px-5 sm:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12 lg:px-16">
          <SeoReportImage
            src={reportImages.keywords}
            alt="Ahrefs keyword ranking report showing total ranking keywords growing from 680 to 2,635 and top-three rankings from 155 to 1,191"
            width={596}
            height={651}
            caption="Ahrefs Site Explorer · June compared with December 2026"
          />

          <div>
            <p className="text-[9px] font-bold tracking-[0.16em] text-[#1765df]">
              03. KEYWORD RANKINGS
            </p>
            <h2 className="mt-3 text-3xl font-extrabold leading-tight tracking-[-0.045em] text-[#10234b] sm:text-4xl">
              From 680 to 2,635 ranking keywords
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#687b99]">
              Ahrefs independently confirms the same growth, with more ranking
              keywords and stronger positions. Almost every keyword now
              appears on page one.
            </p>
            <div className="mt-6 space-y-4">
              {[
                { label: "Positions 1 to 3", before: "155", after: "1,191", width: "100%" },
                { label: "Positions 4 to 10", before: "368", after: "1,410", width: "82%" },
                { label: "All ranking positions", before: "680", after: "2,635", width: "100%" },
                { label: "Positions 11 to 100", before: "157", after: "34", width: "24%" },
              ].map((ranking) => (
                <div key={ranking.label}>
                  <div className="flex items-center justify-between gap-3 text-[10px]">
                    <span className="font-semibold text-[#526887]">{ranking.label}</span>
                    <span className="font-bold text-[#1765df]">
                      {ranking.before} <span className="text-[#9aa8bb]">to</span> {ranking.after}
                    </span>
                  </div>
                  <div className="mt-2 h-2 overflow-hidden rounded-full bg-[#e2ebf8]">
                    <span
                      className="block h-full rounded-full bg-gradient-to-r from-[#1758ca] to-[#43a0ff]"
                      style={{ width: ranking.width }}
                    />
                  </div>
                </div>
              ))}
            </div>
            <p className="mt-5 text-xs leading-relaxed text-[#71819a]">
              Estimated organic traffic grew from around 3.5K to more than 16K
              during the same period.
            </p>
          </div>
        </div>
      </section>

      <section id="websites" className="scroll-mt-24 border-y border-[#dce5f2] bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-16">
          <div className="grid items-start gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-12">
            <div>
              <p className="text-[9px] font-bold tracking-[0.16em] text-[#1765df]">
                04. CLIENT WEBSITES
              </p>
              <h2 className="mt-3 text-3xl font-extrabold leading-tight tracking-[-0.045em] text-[#10234b] sm:text-4xl">
                SEO built around real businesses
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#687b99]">
                From local service providers to international e-commerce, every
                project gets a strategy tailored to its market, audience and
                growth goals.
              </p>

              <div className="mt-6 grid gap-3 sm:grid-cols-3 lg:grid-cols-1">
                {[
                  ["Delicia.no", "Bakery and confectionery · Oslo, Norway"],
                  ["TheBalloonCompany.com", "Balloons and event decor · E-commerce"],
                  ["DigitalDiy.no", "Digital agency · Oslo, Norway"],
                ].map(([name, description]) => (
                  <article key={name} className="rounded-xl border border-[#dce5f2] bg-[#f9fbfe] p-4">
                    <h3 className="text-sm font-bold text-[#10234b]">{name}</h3>
                    <p className="mt-1 text-[10px] leading-relaxed text-[#71819a]">{description}</p>
                  </article>
                ))}
              </div>
            </div>

            <SeoReportImage
              src={reportImages.clients}
              alt="Selected client websites and a six-part SEO system covering technical SEO, research, authority, AI visibility, links, and local search"
              width={596}
              height={755}
              caption="Selected client websites and the integrated SEO programme"
            />
          </div>

          <div className="mt-12 border-t border-[#e5ebf4] pt-9">
            <p className="text-[9px] font-bold tracking-[0.16em] text-[#1765df]">
              A COMPLETE SEO SYSTEM
            </p>
            <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {seoServices.map((service) => (
                <article key={service.title} className="rounded-xl border border-[#dce5f2] bg-[#f9fbfe] p-4">
                  <h3 className="text-sm font-bold text-[#10234b]">{service.title}</h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#71819a]">{service.description}</p>
                </article>
              ))}
            </div>
            <div className="mt-5 grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
              {seoProcess.map((step) => (
                <div key={step.number} className="rounded-xl border border-[#dce5f2] bg-white p-4">
                  <p className="text-xl font-extrabold text-[#1765df]">{step.number}</p>
                  <h3 className="mt-1 text-xs font-bold text-[#10234b]">{step.name}</h3>
                  <p className="mt-1 text-[10px] leading-relaxed text-[#71819a]">{step.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-14 sm:py-18">
        <div className="mx-auto grid max-w-7xl items-center gap-7 px-5 sm:px-8 lg:grid-cols-[1fr_0.9fr] lg:gap-12 lg:px-16">
          <div className="rounded-2xl bg-gradient-to-br from-[#103a91] to-[#2679ee] p-7 text-white shadow-[0_18px_45px_rgba(23,88,200,0.2)] sm:p-9">
            <p className="text-[9px] font-bold tracking-[0.16em] text-white/70">
              READY FOR RESULTS LIKE THESE?
            </p>
            <h2 className="mt-3 text-3xl font-extrabold leading-tight tracking-[-0.045em] sm:text-4xl">
              Let&apos;s find your next growth opportunity.
            </h2>
            <p className="mt-3 max-w-lg text-sm leading-relaxed text-white/75">
              Book a free SEO audit. We&apos;ll review your website, identify
              untapped opportunities and share a clear plan to improve your
              visibility.
            </p>
            <Link
              href="/contact"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-xs font-bold text-[#12438f] transition-colors hover:bg-[#eaf2ff]"
            >
              Book a free SEO audit
              <ArrowIcon className="size-3" />
            </Link>
          </div>

          <SeoReportImage
            src={reportImages.audit}
            alt="SEO audit contact panel from the supplied report with website, call, and WhatsApp contact options"
            width={591}
            height={337}
            caption="SEO audit call-to-action from the supplied case study"
          />
        </div>
      </section>
    </div>
  );
}
