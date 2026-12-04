"use client";

import Link from "next/link";
import { useEffect } from "react";
import { ArrowIcon } from "@/components/icons/arrow";
import { services } from "@/content/services";

const reasons = [
  {
    title: "One joined-up team",
    text: "Websites, design, SEO, and advertising can work together instead of being managed in separate silos.",
  },
  {
    title: "Clear scope and communication",
    text: "We explain the work in plain English, agree priorities, and keep you informed as the project moves forward.",
  },
  {
    title: "Local to Staffordshire",
    text: "Based in Stoke-on-Trent, we work with businesses across Staffordshire and support clients remotely across the UK.",
  },
];

const servicePillars = [
  { number: "01", label: "Build", detail: "Websites and platforms" },
  { number: "02", label: "Design", detail: "Brand and experience" },
  { number: "03", label: "Get found", detail: "SEO and search ads" },
  { number: "04", label: "Grow", detail: "Paid social campaigns" },
];

export function ServicesPageView() {
  useEffect(() => {
    const hash = window.location.hash.slice(1);
    if (!hash) return;

    document.getElementById(hash)?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  }, []);

  return (
    <>
      <section className="relative isolate overflow-hidden bg-background">
        <div className="pointer-events-none absolute -left-28 top-16 size-[420px] rounded-full bg-accent/15 blur-[130px]" />
        <div className="pointer-events-none absolute -right-20 bottom-0 size-[360px] rounded-full bg-accent-end/10 blur-[120px]" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 pb-16 pt-28 md:px-8 md:pb-20 md:pt-32 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 lg:px-16">
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent/10 px-3.5 py-1 text-[11px] font-semibold tracking-[0.14em] text-accent shadow-[0_0_24px_rgba(59,158,255,0.14)]">
              <span className="size-1.5 rounded-full bg-accent" />
              DIGITAL SERVICES · STAFFORDSHIRE
            </p>
            <h1 className="mt-5 text-4xl font-extrabold leading-[1.08] tracking-tight text-foreground sm:text-5xl lg:text-[3.6rem]">
              Everything you need to{" "}
              <span className="bg-gradient-to-r from-accent to-accent-end bg-clip-text text-transparent">
                grow online.
              </span>
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
              Websites, design, SEO, and advertising from one local team.
              Explore each service to see what it covers, how we work, and who
              it can help.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href="#services"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-accent to-accent-end px-5 py-3 text-sm font-semibold text-white shadow-[0_10px_28px_rgba(59,158,255,0.3)] transition-all hover:brightness-110"
              >
                Explore our services
                <ArrowIcon className="size-3.5 rotate-90" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center rounded-xl border border-card-border bg-card/40 px-5 py-3 text-sm font-semibold text-foreground transition-colors hover:border-accent/40 hover:bg-accent/10"
              >
                Talk to our team
              </Link>
            </div>
            <div className="mt-8 flex flex-wrap gap-x-5 gap-y-2 text-xs font-medium text-muted">
              <span>Based in Stoke-on-Trent</span>
              <span className="text-accent">•</span>
              <span>Serving Staffordshire and UK-wide</span>
              <span className="text-accent">•</span>
              <span>Clear, tailored project scopes</span>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-xl">
            <div className="absolute -inset-5 rounded-[2rem] bg-gradient-to-br from-accent/15 via-transparent to-accent-end/15 blur-2xl" />
            <div className="relative overflow-hidden rounded-[1.75rem] border border-white/10 bg-[#0c1525]/90 p-5 shadow-[0_28px_80px_rgba(0,0,0,0.35)] sm:p-7">
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <div>
                  <p className="text-[10px] font-semibold tracking-[0.16em] text-accent">
                    UVT DIGITAL STUDIO
                  </p>
                  <p className="mt-1 text-sm font-semibold text-foreground">
                    One team. Connected services.
                  </p>
                </div>
                <span className="flex size-10 items-center justify-center rounded-xl bg-gradient-to-br from-accent to-accent-end text-xs font-extrabold text-white shadow-[0_8px_24px_rgba(59,158,255,0.28)]">
                  UVT
                </span>
              </div>
              <div className="mt-5 grid grid-cols-2 gap-3">
                {servicePillars.map((pillar) => (
                  <div
                    key={pillar.number}
                    className="rounded-2xl border border-white/8 bg-white/[0.04] p-4 transition-colors hover:border-accent/30 hover:bg-accent/5"
                  >
                    <p className="text-[10px] font-bold tracking-[0.12em] text-accent">
                      {pillar.number}
                    </p>
                    <h2 className="mt-3 text-base font-bold text-foreground">
                      {pillar.label}
                    </h2>
                    <p className="mt-1 text-xs leading-relaxed text-muted">
                      {pillar.detail}
                    </p>
                  </div>
                ))}
              </div>
              <p className="mt-4 rounded-xl border border-white/8 bg-white/[0.03] px-4 py-3 text-xs leading-relaxed text-muted">
                Start with one service or bring the pieces together around your
                business goals.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section
        id="services"
        className="scroll-mt-24 bg-[#FAF9F6] py-16 md:py-20"
      >
        <div className="mx-auto max-w-7xl px-5 md:px-8 lg:px-16">
          <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <p className="text-[11px] font-semibold tracking-[0.15em] text-accent">
                EXPLORE WHAT WE DO
              </p>
              <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-black sm:text-4xl">
                Find the right service for your next step.
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-[#596273]">
              Select a service to see the details, deliverables, and the way we
              approach the work.
            </p>
          </div>

          <div className="mt-9 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {services.map((service, index) => (
              <article
                key={service.id}
                id={service.slug}
                className="group scroll-mt-28 overflow-hidden rounded-2xl border border-black/5 bg-white shadow-[0_10px_30px_rgba(15,23,42,0.05)] transition-all duration-300 hover:-translate-y-1 hover:border-accent/25 hover:shadow-[0_20px_44px_rgba(59,158,255,0.12)]"
              >
                <Link
                  href={`/services/${service.slug}`}
                  aria-label={`Explore ${service.title}`}
                  className="flex h-full flex-col p-5 outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-accent sm:p-6"
                >
                  <div className="flex items-center justify-between">
                    <span className="flex size-12 items-center justify-center rounded-2xl border border-accent/15 bg-gradient-to-br from-accent/15 to-accent-end/10 text-2xl shadow-[0_8px_20px_rgba(59,158,255,0.12)]">
                      {service.icon}
                    </span>
                    <span className="text-xs font-bold tracking-[0.12em] text-black/35">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <h3 className="mt-5 text-xl font-extrabold tracking-tight text-black transition-colors group-hover:text-accent">
                    {service.title}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-[#596273]">
                    {service.description}
                  </p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {service.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-black/5 bg-[#f7f8fa] px-2.5 py-1 text-[11px] font-medium text-[#596273]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-accent">
                    Explore service
                    <ArrowIcon className="size-3.5 transition-transform group-hover:translate-x-1" />
                  </span>
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-background py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-5 md:px-8 lg:px-16">
          <div className="max-w-2xl">
            <p className="text-[11px] font-semibold tracking-[0.15em] text-accent">
              WHY WORK WITH UVT
            </p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
              A practical partner for your digital growth.
            </h2>
          </div>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {reasons.map((reason, index) => (
              <article
                key={reason.title}
                className="relative overflow-hidden rounded-2xl border border-card-border bg-card p-6 shadow-[0_12px_36px_rgba(0,0,0,0.2)]"
              >
                <span className="text-xs font-bold tracking-[0.14em] text-accent">
                  0{index + 1}
                </span>
                <h3 className="mt-3 text-lg font-bold text-foreground">
                  {reason.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {reason.text}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-background pb-20">
        <div className="mx-auto max-w-5xl px-5 md:px-8">
          <div className="relative overflow-hidden rounded-[1.75rem] border border-white/10 bg-gradient-to-br from-[#101d32] to-[#0b1321] px-6 py-10 text-center shadow-[0_20px_60px_rgba(0,0,0,0.25)] sm:px-10 sm:py-12">
            <div className="pointer-events-none absolute -right-16 -top-24 size-64 rounded-full bg-accent/15 blur-[90px]" />
            <div className="relative mx-auto max-w-2xl">
              <h2 className="text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
                Not sure where to start?
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-muted sm:text-base">
                Tell us what you want to improve. We will help you explore the
                right service and agree a clear next step.
              </p>
              <Link
                href="/contact"
                className="mt-7 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-accent to-accent-end px-5 py-3 text-sm font-semibold text-white shadow-[0_10px_28px_rgba(59,158,255,0.3)] transition-all hover:brightness-110"
              >
                Talk to our team
                <ArrowIcon className="size-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
