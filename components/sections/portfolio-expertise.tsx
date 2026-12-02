import Link from "next/link";
import { ArrowIcon } from "@/components/icons/arrow";

type PreviewKind = "search" | "experience" | "website" | "campaign";

type ExpertiseItem = {
  number: string;
  category: string;
  title: string;
  description: string;
  href: string;
  preview: PreviewKind;
};

const expertiseItems: ExpertiseItem[] = [
  {
    number: "01",
    category: "SEARCH VISIBILITY",
    title: "SEO & Organic Growth",
    description:
      "Build lasting visibility with technical SEO, useful content and a strategy shaped around real search intent.",
    href: "/services/seo",
    preview: "search",
  },
  {
    number: "02",
    category: "DIGITAL EXPERIENCE",
    title: "UI/UX Design",
    description:
      "Make complex journeys feel simple with clear structure, useful interfaces and customer-first design.",
    href: "/services/ui-ux-design",
    preview: "experience",
  },
  {
    number: "03",
    category: "WEB & PRODUCT",
    title: "Website Design & Development",
    description:
      "Create responsive websites and digital products that bring your brand, content and customer journeys together.",
    href: "/services/web-development",
    preview: "website",
  },
  {
    number: "04",
    category: "PAID CAMPAIGNS",
    title: "Paid Social Campaigns",
    description:
      "Pair audience-led targeting with clear creative and focused landing journeys across social platforms.",
    href: "/services/paid-social-campaigns",
    preview: "campaign",
  },
];

function ExpertisePreview({ kind }: { kind: PreviewKind }) {
  if (kind === "search") {
    return (
      <div
        aria-hidden="true"
        className="relative flex h-[190px] flex-col justify-between overflow-hidden rounded-2xl bg-[#0b1c34] p-5 text-white"
      >
        <div className="absolute -right-8 -top-10 size-32 rounded-full bg-[#347fff]/20 blur-2xl" />
        <div className="relative flex items-start justify-between gap-3">
          <div>
            <p className="text-[8px] font-bold tracking-[0.16em] text-white/45">
              SEARCH STRATEGY
            </p>
            <p className="mt-1.5 text-sm font-semibold">Be found for what matters.</p>
          </div>
          <span className="rounded-full border border-white/10 bg-white/[0.06] px-2.5 py-1 text-[7px] font-semibold text-[#9fc5ff]">
            SEO + AI
          </span>
        </div>
        <div className="relative">
          <div className="flex h-12 items-end gap-1.5">
            {[32, 46, 39, 62, 54, 74, 68, 92, 82, 100].map((height, index) => (
              <span
                key={index}
                className={`flex-1 rounded-t-sm ${
                  index === 9 ? "bg-[#52c6a0]" : "bg-[#347fff]/55"
                }`}
                style={{ height: `${height}%` }}
              />
            ))}
          </div>
          <div className="mt-3 flex flex-wrap gap-1.5">
            {["Technical", "Content", "Authority"].map((item) => (
              <span
                key={item}
                className="rounded-full border border-white/10 px-2 py-1 text-[7px] text-white/60"
              >
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (kind === "experience") {
    return (
      <div
        aria-hidden="true"
        className="h-[190px] overflow-hidden rounded-2xl bg-[#e8eef8] p-4"
      >
        <div className="h-full overflow-hidden rounded-xl border border-[#e4e9f1] bg-white p-3 shadow-[0_8px_24px_rgba(16,33,58,0.08)]">
          <div className="flex items-center gap-1.5">
            <span className="size-1.5 rounded-full bg-[#f28a80]" />
            <span className="size-1.5 rounded-full bg-[#f4c55a]" />
            <span className="size-1.5 rounded-full bg-[#70c69a]" />
            <span className="ml-2 h-2.5 flex-1 rounded-full bg-[#f1f3f6]" />
          </div>
          <div className="mt-4 flex items-center justify-between">
            <p className="text-[8px] font-bold tracking-[0.12em] text-[#52637a]">
              USER JOURNEY
            </p>
            <span className="rounded-full bg-[#eef4ff] px-2 py-1 text-[7px] font-semibold text-[#347fff]">
              FLOW 01
            </span>
          </div>
          <div className="mt-3 grid grid-cols-3 gap-2">
            {[
              ["Discover", "bg-[#dce8fb]"],
              ["Explore", "bg-[#d9efe8]"],
              ["Choose", "bg-[#eee6ff]"],
            ].map(([label, color], index) => (
              <div key={label} className="relative">
                <div className={`rounded-lg ${color} p-2`}>
                  <span className="flex size-5 items-center justify-center rounded-full bg-white text-[7px] font-bold text-[#52637a]">
                    0{index + 1}
                  </span>
                  <p className="mt-2 text-[8px] font-semibold text-[#34445c]">
                    {label}
                  </p>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-3 flex items-center gap-2">
            <span className="h-1.5 w-2/3 rounded-full bg-[#e8edf4]" />
            <span className="h-1.5 w-1/3 rounded-full bg-[#e8edf4]" />
          </div>
        </div>
      </div>
    );
  }

  if (kind === "website") {
    return (
      <div
        aria-hidden="true"
        className="relative h-[190px] overflow-hidden rounded-2xl bg-[#e7eeea] p-4"
      >
        <div className="absolute bottom-4 left-4 right-12 top-4 overflow-hidden rounded-xl border border-[#dce4ef] bg-white shadow-[0_12px_28px_rgba(16,33,58,0.12)]">
          <div className="flex h-6 items-center gap-1 border-b border-[#e9edf2] px-2">
            <span className="size-1.5 rounded-full bg-[#f28a80]" />
            <span className="size-1.5 rounded-full bg-[#f4c55a]" />
            <span className="size-1.5 rounded-full bg-[#70c69a]" />
            <span className="ml-2 h-2 flex-1 rounded-full bg-[#f1f3f6]" />
          </div>
          <div className="p-3">
            <div className="flex items-center justify-between">
              <span className="text-[7px] font-extrabold tracking-wide text-[#10213a]">
                YOUR BRAND
              </span>
              <span className="h-2 w-14 rounded-full bg-[#e7ebf1]" />
            </div>
            <div className="mt-3 grid grid-cols-[1.1fr_0.9fr] gap-2 rounded-lg bg-[#f3f6f2] p-2.5">
              <div>
                <span className="block h-2 w-4/5 rounded-full bg-[#10213a]" />
                <span className="mt-1.5 block h-1 w-full rounded-full bg-[#cbd4df]" />
                <span className="mt-1 block h-1 w-3/4 rounded-full bg-[#cbd4df]" />
                <span className="mt-2 block h-3 w-12 rounded-sm bg-[#347fff]" />
              </div>
              <div className="rounded-md bg-[#d9e7dc]" />
            </div>
            <div className="mt-2 grid grid-cols-3 gap-1.5">
              <span className="h-5 rounded bg-[#f1f3f6]" />
              <span className="h-5 rounded bg-[#f1f3f6]" />
              <span className="h-5 rounded bg-[#f1f3f6]" />
            </div>
          </div>
        </div>
        <div className="absolute bottom-3 right-3 top-12 w-[23%] min-w-[66px] max-w-[86px] overflow-hidden rounded-[12px] border-[3px] border-[#10213a] bg-white shadow-[0_10px_22px_rgba(16,33,58,0.2)]">
          <div className="mx-auto mt-1.5 h-1 w-5 rounded-full bg-[#dce2e9]" />
          <div className="p-1.5">
            <span className="block h-1.5 w-4/5 rounded-full bg-[#10213a]" />
            <span className="mt-1 block h-1 w-full rounded-full bg-[#d4dbe5]" />
            <span className="mt-1 block h-1 w-3/4 rounded-full bg-[#d4dbe5]" />
            <span className="mt-2 block h-8 rounded bg-[#d9e7dc]" />
            <span className="mt-1.5 block h-2 rounded-sm bg-[#347fff]" />
          </div>
        </div>
        <span className="absolute bottom-2 left-5 rounded-full bg-white/90 px-2.5 py-1 text-[7px] font-bold tracking-wide text-[#52637a] shadow-sm">
          RESPONSIVE PREVIEW
        </span>
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className="relative flex h-[190px] flex-col justify-between overflow-hidden rounded-2xl bg-[#0b1c34] p-5 text-white"
    >
      <div className="absolute -right-10 -top-12 size-36 rounded-full bg-[#347fff]/20 blur-2xl" />
      <div className="relative flex items-center justify-between">
        <p className="text-[8px] font-bold tracking-[0.15em] text-white/50">
          CAMPAIGN CREATIVE
        </p>
        <span className="rounded-full border border-white/10 bg-white/[0.06] px-2.5 py-1 text-[7px] font-semibold text-[#9fc5ff]">
          SOCIAL
        </span>
      </div>
      <div className="relative">
        <p className="max-w-[220px] text-lg font-extrabold leading-tight tracking-[-0.04em] sm:text-xl">
          Give people a clear reason to act.
        </p>
        <p className="mt-2 max-w-[190px] text-[8px] leading-relaxed text-white/55">
          Strong creative, a relevant offer and a focused next step.
        </p>
      </div>
      <div className="relative flex items-center justify-between gap-3">
        <div className="flex gap-1.5">
          {["Meta", "Creative", "Landing page"].map((item) => (
            <span
              key={item}
              className="rounded-full border border-white/10 px-2 py-1 text-[6px] text-white/65"
            >
              {item}
            </span>
          ))}
        </div>
        <span className="shrink-0 rounded-lg bg-[#347fff] px-2.5 py-1.5 text-[7px] font-bold">
          Get in touch
        </span>
      </div>
    </div>
  );
}

export function PortfolioExpertise() {
  return (
    <section
      id="capabilities"
      className="relative overflow-hidden bg-[#f7f9fc] pt-8 pb-16 sm:pt-10 sm:pb-20 lg:pt-12 lg:pb-24"
    >
      <div className="pointer-events-none absolute -left-40 top-1/3 size-[420px] rounded-full bg-[#49a88d]/[0.07] blur-[120px]" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-16">
        <div className="grid gap-5 md:grid-cols-[0.9fr_1.1fr] md:items-end">
          <div>
            <p className="inline-flex items-center gap-2 text-[10px] font-bold tracking-[0.16em] text-[#2869d8]">
              <span className="size-1.5 rotate-45 border-2 border-[#347fff]" />
              OUR EXPERTISE
            </p>
            <h2 className="mt-3 text-3xl font-extrabold leading-tight tracking-[-0.05em] text-[#10213a] sm:text-4xl">
              The right expertise for every next step.
            </h2>
          </div>
          <p className="max-w-2xl text-sm leading-relaxed text-[#68778d] sm:text-base">
            From getting discovered to turning attention into action, we bring
            the right mix of strategy, design and digital delivery.
          </p>
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {expertiseItems.map((item) => (
            <article
              key={item.number}
              className="group flex h-full flex-col overflow-hidden rounded-[22px] border border-[#dce4ef] bg-white shadow-[0_10px_32px_rgba(16,33,58,0.045)] transition-all duration-300 hover:-translate-y-1 hover:border-[#b8d0f4] hover:shadow-[0_20px_44px_rgba(16,33,58,0.09)]"
            >
              <div className="p-3 sm:p-4">
                <ExpertisePreview kind={item.preview} />
              </div>

              <div className="flex flex-1 flex-col px-5 pb-5 pt-1 sm:px-6 sm:pb-6">
                <div className="flex items-center gap-2.5">
                  <span className="text-[9px] font-bold tracking-[0.12em] text-[#347fff]">
                    {item.number}
                  </span>
                  <span className="h-px w-5 bg-[#dce4ef]" />
                  <span className="text-[8px] font-bold tracking-[0.12em] text-[#8995a5]">
                    {item.category}
                  </span>
                </div>

                <h3 className="mt-3 text-lg font-bold leading-snug tracking-[-0.035em] text-[#10213a]">
                  {item.title}
                </h3>
                <p className="mt-2 text-xs leading-[1.75] text-[#68778d]">
                  {item.description}
                </p>

                <Link
                  href={item.href}
                  className="mt-auto inline-flex w-fit items-center gap-2 pt-5 text-[11px] font-bold text-[#10213a] transition-colors hover:text-[#2869d8]"
                >
                  Explore capability
                  <ArrowIcon className="size-3.5 transition-transform group-hover:translate-x-0.5" />
                </Link>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-8 flex flex-col gap-5 rounded-[24px] bg-[#0b1c34] px-6 py-7 text-white sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <div>
            <p className="text-[9px] font-bold tracking-[0.16em] text-[#91bcff]">
              HAVE A PROJECT IN MIND?
            </p>
            <h3 className="mt-2 text-xl font-bold tracking-[-0.035em] sm:text-2xl">
              Let&apos;s make the next step count.
            </h3>
          </div>
          <Link
            href="/contact"
            className="inline-flex w-fit shrink-0 items-center gap-2 rounded-xl bg-white px-5 py-3 text-xs font-bold text-[#10213a] transition-colors hover:bg-[#eaf2ff]"
          >
            Talk to our team
            <ArrowIcon className="size-3.5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
