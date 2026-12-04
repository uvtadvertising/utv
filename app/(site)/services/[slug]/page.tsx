import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowIcon } from "@/components/icons/arrow";
import { PaidSocialCampaignDetail } from "@/components/sections/paid-social-campaign-detail";
import { SeoCaseStudyDetail } from "@/components/sections/seo-case-study-detail";
import { UiUxDesignDetail } from "@/components/sections/ui-ux-design-detail";
import { WebDevelopmentDetail } from "@/components/sections/web-development-detail";
import { services } from "@/content/services";
import { serviceDetails } from "@/content/service-details";

type ServicePageProps = PageProps<"/services/[slug]">;

function getService(slug: string) {
  return services.find((service) => service.slug === slug);
}

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: ServicePageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);

  if (!service) notFound();

  return {
    title:
      service.slug === "seo"
        ? "SEO That Ranks on Google and Earns AI Citations | UVT Advertising"
        : service.slug === "web-development"
          ? "Website Design & Development"
        : `${service.title} | UVT Advertising`,
    description: service.description,
  };
}

export default async function ServiceDetailPage({
  params,
}: ServicePageProps) {
  const { slug } = await params;
  const service = getService(slug);

  if (!service) notFound();

  if (service.slug === "paid-social-campaigns") {
    return <PaidSocialCampaignDetail />;
  }

  if (service.slug === "seo") {
    return <SeoCaseStudyDetail />;
  }

  if (service.slug === "ui-ux-design") {
    return <UiUxDesignDetail />;
  }

  if (service.slug === "web-development") {
    return <WebDevelopmentDetail />;
  }

  const details = serviceDetails.find((item) => item.slug === service.slug);

  if (!details) notFound();

  return (
    <>
      <section className="relative isolate overflow-hidden bg-background">
        <div className="pointer-events-none absolute -right-24 -top-20 size-[420px] rounded-full bg-accent/12 blur-[120px]" />
        <div className="relative mx-auto max-w-7xl px-5 pb-14 pt-28 md:px-8 md:pb-16 md:pt-32 lg:px-16">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 text-sm font-medium text-muted transition-colors hover:text-accent"
          >
            <ArrowIcon className="size-3.5 rotate-180" />
            All services
          </Link>

          <div className="mt-10 max-w-3xl">
            <p className="inline-flex items-center gap-2 rounded-full border border-accent/25 bg-accent/10 px-3.5 py-1 text-[11px] font-semibold tracking-[0.14em] text-accent">
              <span className="size-1.5 rounded-full bg-accent" />
              SERVICE CAPABILITY
            </p>
            <h1 className="mt-5 text-4xl font-extrabold leading-[1.12] tracking-tight text-foreground sm:text-5xl">
              {service.title}
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted sm:text-[17px]">
              {service.description}
            </p>

            <div className="mt-6 flex flex-wrap gap-2">
              {service.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-accent/20 bg-accent/10 px-3 py-1.5 text-xs font-medium text-accent"
                >
                  {tag}
                </span>
              ))}
            </div>

            <Link
              href="/contact"
              className="btn-gradient mt-8 inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm"
            >
              Discuss this service
              <ArrowIcon className="size-3.5" />
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-[#FAF9F6] py-14 sm:py-16">
        <div className="mx-auto grid max-w-7xl gap-5 px-5 md:grid-cols-[1.4fr_0.8fr] md:px-8 lg:gap-7 lg:px-16">
          <article className="rounded-2xl border border-black/5 bg-white p-6 shadow-[0_10px_30px_rgba(15,23,42,0.05)] sm:p-8">
            <p className="text-[11px] font-semibold tracking-[0.14em] text-accent">
              SERVICE OVERVIEW
            </p>
            <h2 className="mt-3 text-2xl font-bold tracking-tight text-[#10213a]">
              {details.overviewHeading}
            </h2>
            <div className="mt-5 space-y-4 text-sm leading-relaxed text-[#4b5563]">
              {details.overview.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </article>

          <aside className="rounded-2xl border border-black/5 bg-[#eef1f3] p-6 sm:p-8">
            <p className="text-[11px] font-semibold tracking-[0.14em] text-accent">
              A GOOD FIT FOR
            </p>
            <h2 className="mt-3 text-2xl font-bold tracking-tight text-[#10213a]">
              Is this right for you?
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#68778d]">
              {service.perfectFor}
            </p>
            <Link
              href="/contact"
              className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-[#10213a] transition-colors hover:text-accent"
            >
              Talk to our team
              <ArrowIcon className="size-3.5" />
            </Link>
          </aside>
        </div>
      </section>

      <section className="bg-background py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-5 md:px-8 lg:px-16">
          <div className="max-w-2xl">
            <p className="text-[11px] font-semibold tracking-[0.14em] text-accent">
              WHAT&apos;S INCLUDED
            </p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
              Practical support, shaped around this service.
            </h2>
          </div>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {details.included.map((item, index) => (
              <article
                key={item.title}
                className="rounded-2xl border border-card-border bg-card p-5 shadow-[0_12px_32px_rgba(0,0,0,0.18)] sm:p-6"
              >
                <span className="text-xs font-bold tracking-[0.14em] text-accent">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-3 text-lg font-bold text-foreground">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {item.text}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#FAF9F6] py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-5 md:px-8 lg:px-16">
          <div className="max-w-2xl">
            <p className="text-[11px] font-semibold tracking-[0.14em] text-accent">
              HOW WE WORK
            </p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-black sm:text-4xl">
              A clear process from first conversation to delivery.
            </h2>
          </div>
          <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {details.process.map((step, index) => (
              <li
                key={step.title}
                className="rounded-2xl border border-black/5 bg-white p-5 shadow-[0_8px_24px_rgba(15,23,42,0.05)]"
              >
                <span className="flex size-9 items-center justify-center rounded-xl bg-accent/10 text-xs font-bold text-accent">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-4 font-bold text-[#10213a]">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#596273]">
                  {step.text}
                </p>
              </li>
            ))}
          </ol>
          <div className="mt-9">
            <Link
              href="/contact"
              className="btn-gradient inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm"
            >
              Discuss {service.title}
              <ArrowIcon className="size-3.5" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
