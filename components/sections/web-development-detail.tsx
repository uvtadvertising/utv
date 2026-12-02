import Link from "next/link";
import { ArrowIcon } from "@/components/icons/arrow";

const websitePrinciples = [
  {
    number: "01",
    title: "Built around your customers",
    detail:
      "Clear page structure and useful content help visitors find the information they need.",
  },
  {
    number: "02",
    title: "Designed for every screen",
    detail:
      "Responsive layouts keep the experience easy to use on mobile, tablet and desktop.",
  },
  {
    number: "03",
    title: "Made to move quickly",
    detail:
      "Lean, considered builds support a fast experience without unnecessary complexity.",
  },
  {
    number: "04",
    title: "Ready to be found",
    detail:
      "Technical foundations and page structure give search engines a clear place to start.",
  },
];

const buildSteps = [
  {
    number: "01",
    title: "Plan",
    detail: "Agree your audience, goals, sitemap and the content each page needs.",
  },
  {
    number: "02",
    title: "Design",
    detail: "Shape the visual direction and responsive layouts around your brand.",
  },
  {
    number: "03",
    title: "Build",
    detail: "Develop the agreed pages, features and content management approach.",
  },
  {
    number: "04",
    title: "Launch",
    detail: "Review the finished site, check key journeys and prepare it to go live.",
  },
];

type WebsiteProject = {
  number: string;
  category: string;
  projectType: string;
  title: string;
  description: string;
  highlights: string[];
  stack: string[];
  featured?: boolean;
};

const websiteProjects: WebsiteProject[] = [
  {
    number: "01",
    category: "SMART MOBILITY",
    projectType: "FULL-STACK PLATFORM",
    title: "Electric Love",
    description:
      "An EV rental platform where verified drivers can find available vehicles, book rentals and coordinate pickup.",
    highlights: [
      "AI identity verification",
      "Online vehicle bookings",
      "Interactive pickup maps",
      "English and Spanish",
    ],
    stack: ["React", "TypeScript", "Tailwind CSS", "Supabase", "REST APIs"],
    featured: true,
  },
  {
    number: "02",
    category: "HOME SERVICES",
    projectType: "LEAD MANAGEMENT PLATFORM",
    title: "Roof Service Platform",
    description:
      "A full-stack platform connecting customers, contractors and administrators through dedicated portals and lead workflows.",
    highlights: [
      "Role-based portals",
      "Radius-based lead assignment",
      "Payments and appointments",
      "CRM and email automation",
    ],
    stack: [
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Supabase",
      "Stripe",
      "Calendly",
      "Twenty CRM",
    ],
  },
  {
    number: "03",
    category: "VENDING & FINTECH",
    projectType: "CUSTOMER AUTOMATION",
    title: "Vending Refund Automation",
    description:
      "A mobile-first, multilingual platform for customers to report faults and request vending-machine refunds.",
    highlights: [
      "Automated refund workflow",
      "Fault reporting",
      "Five language support",
      "Admin and scheduled reports",
    ],
    stack: ["Payment APIs", "Resend", "Scheduled automation"],
  },
  {
    number: "04",
    category: "FINTECH & AI",
    projectType: "WEB APPLICATION",
    title: "AI Trading Signals Platform",
    description:
      "A real-time trading signals product with secure accounts, recurring subscriptions and access to historical signals.",
    highlights: [
      "Real-time signal delivery",
      "Tiered subscriptions",
      "Historical signal access",
      "Secure identity management",
    ],
    stack: ["React", "Python", "Zitadel", "Stripe"],
  },
  {
    number: "05",
    category: "SPORTS & LEISURE",
    projectType: "DEMO BUILD",
    title: "Cricket Venue Booking",
    description:
      "A demo cricket venue website presenting facilities, practice sessions, ground hire and an online booking journey.",
    highlights: [
      "Venue and facilities",
      "Practice session booking",
      "Ground hire",
      "Coaching information",
    ],
    stack: [],
  },
];

function WebsiteProjectCard({ project }: { project: WebsiteProject }) {
  return (
    <article
      className={`group overflow-hidden rounded-2xl border border-[#dce4ef] bg-white shadow-[0_10px_30px_rgba(16,33,58,0.05)] transition-shadow hover:shadow-[0_18px_42px_rgba(16,33,58,0.1)] ${
        project.featured ? "md:col-span-2" : ""
      }`}
    >
      <div className="relative overflow-hidden border-b border-[#e8edf3] bg-gradient-to-br from-[#f0f5ff] via-white to-[#eef8f3] p-6 sm:p-7">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-8 -top-12 size-36 rounded-full bg-[#347fff]/[0.07] transition-transform duration-300 group-hover:scale-110"
        />
        <div className="relative flex flex-wrap items-center gap-3">
          <span className="flex size-10 items-center justify-center rounded-xl bg-[#10213a] text-xs font-bold text-white shadow-sm">
            {project.number}
          </span>
          <p className="text-[10px] font-bold tracking-[0.14em] text-[#2869d8]">
            {project.category}
          </p>
          <span className="ml-auto rounded-full border border-[#dce4ef] bg-white/80 px-3 py-1.5 text-[9px] font-bold tracking-[0.08em] text-[#52637a]">
            {project.projectType}
          </span>
        </div>
        <h3 className="relative mt-6 text-2xl font-extrabold tracking-[-0.045em] text-[#10213a] sm:text-[28px]">
          {project.title}
        </h3>
        <p className="relative mt-2 max-w-2xl text-sm leading-relaxed text-[#68778d]">
          {project.description}
        </p>
      </div>

      <div className="p-6 sm:p-7">
        <p className="text-[9px] font-bold tracking-[0.14em] text-[#8995a5]">
          PROJECT HIGHLIGHTS
        </p>
        <ul className="mt-3 grid gap-2 sm:grid-cols-2">
          {project.highlights.map((highlight) => (
            <li
              key={highlight}
              className="flex items-start gap-2.5 text-xs leading-relaxed text-[#52637a]"
            >
              <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-[#347fff]" />
              {highlight}
            </li>
          ))}
        </ul>

        {project.stack.length > 0 ? (
          <div className="mt-6 border-t border-[#e8edf3] pt-5">
            <p className="text-[9px] font-bold tracking-[0.14em] text-[#8995a5]">
              TECHNOLOGIES &amp; INTEGRATIONS
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              {project.stack.map((item) => (
                <span
                  key={item}
                  className="rounded-full bg-[#f3f6fa] px-3 py-1.5 text-[10px] font-medium text-[#52637a]"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        ) : null}
      </div>
    </article>
  );
}

function WebsiteConceptPreview() {
  return (
    <div
      role="img"
      aria-label="Illustrative responsive website layout on desktop and mobile"
      className="relative overflow-hidden rounded-[26px] border border-[#dce4ef] bg-gradient-to-br from-[#e7edf5] via-[#f2f4f3] to-[#e6f1ec] p-4 shadow-[0_24px_60px_rgba(16,33,58,0.12)] sm:p-6"
    >
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="text-[9px] font-bold tracking-[0.16em] text-[#2869d8]">
            RESPONSIVE LAYOUT PREVIEW
          </p>
          <p className="mt-1 text-[10px] font-medium text-[#718096]">
            A sample layout, not a project
          </p>
        </div>
        <span className="rounded-full border border-white/80 bg-white/70 px-2.5 py-1 text-[8px] font-bold text-[#52637a]">
          DESKTOP + MOBILE
        </span>
      </div>

      <div className="relative mx-auto mt-5 max-w-[530px] pb-5 pr-5 sm:mt-6 sm:pb-6 sm:pr-8">
        <div className="overflow-hidden rounded-lg border-[3px] border-[#10213a] bg-white shadow-[0_18px_36px_rgba(16,33,58,0.2)] sm:rounded-xl sm:border-4">
          <div className="flex h-6 items-center gap-1.5 border-b border-[#e9edf2] bg-white px-2 sm:h-8 sm:px-3">
            <span className="size-1.5 rounded-full bg-[#f28a80] sm:size-2" />
            <span className="size-1.5 rounded-full bg-[#f4c55a] sm:size-2" />
            <span className="size-1.5 rounded-full bg-[#70c69a] sm:size-2" />
            <span className="ml-2 h-2.5 flex-1 rounded-full bg-[#f1f3f6] sm:ml-3 sm:h-3" />
          </div>

          <div className="bg-[#fbfaf6] p-3 sm:p-5">
            <div className="flex items-center justify-between">
              <span className="text-[7px] font-extrabold tracking-[0.08em] text-[#10213a] sm:text-[10px]">
                YOUR BRAND
              </span>
              <div className="flex items-center gap-2 sm:gap-4">
                {["About", "Services", "Contact"].map((item) => (
                  <span
                    key={item}
                    className="text-[5px] font-medium text-[#637084] sm:text-[7px]"
                  >
                    {item}
                  </span>
                ))}
                <span className="rounded-sm bg-[#2869d8] px-2 py-1 text-[5px] font-bold text-white sm:px-2.5 sm:text-[7px]">
                  Get in touch
                </span>
              </div>
            </div>

            <div className="mt-3 grid min-h-[130px] grid-cols-[1.05fr_0.95fr] items-center gap-2 rounded-md bg-[#eeeae1] p-3 sm:mt-5 sm:min-h-[190px] sm:gap-4 sm:rounded-lg sm:p-5">
              <div>
                <span className="text-[5px] font-bold tracking-[0.12em] text-[#688070] sm:text-[7px]">
                  THOUGHTFUL WORK. LASTING VALUE.
                </span>
                <p className="mt-2 text-[17px] font-extrabold leading-[0.98] tracking-[-0.06em] text-[#10213a] sm:mt-3 sm:text-[27px]">
                  Good work
                  <br />
                  starts here.
                </p>
                <p className="mt-2 max-w-[150px] text-[5px] leading-relaxed text-[#697486] sm:mt-3 sm:max-w-[210px] sm:text-[7px]">
                  A clear introduction to the business, its services and how to
                  take the next step.
                </p>
                <span className="mt-2 inline-flex items-center gap-1 rounded-sm bg-[#2869d8] px-2 py-1 text-[5px] font-bold text-white sm:mt-3 sm:px-2.5 sm:text-[7px]">
                  Explore services <span aria-hidden="true">&gt;</span>
                </span>
              </div>
              <div className="relative flex h-full min-h-[100px] items-center justify-center overflow-hidden rounded-md bg-[#d6dfd5] sm:min-h-[150px]">
                <div className="absolute -right-4 -top-5 size-20 rounded-full bg-[#b7c8b7] sm:-right-6 sm:-top-8 sm:size-32" />
                <div className="absolute bottom-0 left-0 h-1/2 w-full bg-[#7e9a87]" />
                <div className="relative z-10 flex h-[68%] w-[67%] items-end justify-center overflow-hidden rounded-t-full border-[3px] border-[#f5f2e9] bg-gradient-to-b from-[#ced8c9] to-[#8fa593] sm:border-4">
                  <span className="mb-2 h-1/2 w-[45%] rounded-t-full bg-[#f5f2e9]/80 sm:mb-3" />
                </div>
              </div>
            </div>

            <div className="mt-3 grid grid-cols-3 gap-2 sm:mt-4 sm:gap-3">
              {[
                ["01", "Plan with purpose"],
                ["02", "Built around people"],
                ["03", "Ready to grow"],
              ].map(([number, label]) => (
                <div
                  key={number}
                  className="rounded-sm border border-[#e8e9e5] bg-white p-2 sm:p-3"
                >
                  <span className="text-[5px] font-bold text-[#2869d8] sm:text-[7px]">
                    {number}
                  </span>
                  <p className="mt-1 text-[6px] font-bold leading-tight text-[#34445c] sm:text-[8px]">
                    {label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="absolute bottom-0 right-0 w-[27%] max-w-[130px] overflow-hidden rounded-[14px] border-[3px] border-[#10213a] bg-[#fbfaf6] shadow-[0_14px_28px_rgba(16,33,58,0.24)] sm:rounded-[18px] sm:border-4">
          <div className="flex h-4 items-center justify-center sm:h-5">
            <span className="h-1 w-7 rounded-full bg-[#d8dde5] sm:w-9" />
          </div>
          <div className="px-2 pb-2 sm:px-2.5 sm:pb-2.5">
            <div className="flex items-center justify-between">
              <span className="text-[5px] font-extrabold text-[#10213a] sm:text-[6px]">
                YOUR BRAND
              </span>
              <span className="flex flex-col gap-[2px]" aria-hidden="true">
                <span className="h-px w-2 bg-[#52637a]" />
                <span className="h-px w-2 bg-[#52637a]" />
                <span className="h-px w-2 bg-[#52637a]" />
              </span>
            </div>
            <div className="mt-2 rounded-sm bg-[#eeeae1] p-2 sm:mt-2.5 sm:p-2.5">
              <p className="text-[10px] font-extrabold leading-[0.98] tracking-[-0.05em] text-[#10213a] sm:text-[13px]">
                Good work
                <br />
                starts here.
              </p>
              <span className="mt-2 block h-1 w-4/5 rounded-full bg-[#c4c6c1]" />
              <span className="mt-1 block h-1 w-3/5 rounded-full bg-[#c4c6c1]" />
              <span className="mt-2 block h-3 w-12 rounded-sm bg-[#2869d8] sm:h-4 sm:w-16" />
            </div>
            <div className="mt-1.5 h-8 rounded-sm bg-[#a7b9a9] sm:mt-2 sm:h-10" />
          </div>
        </div>
      </div>

      <p className="text-center text-[8px] font-medium text-[#718096]">
        Illustrative example layout — not a client project
      </p>
    </div>
  );
}

export function WebDevelopmentDetail() {
  return (
    <div className="bg-[#f7f9fc] text-[#10213a]">
      <section className="relative isolate overflow-hidden">
        <div className="pointer-events-none absolute -right-32 -top-32 size-[520px] rounded-full bg-[#dceaff] blur-[110px]" />
        <div className="pointer-events-none absolute -left-40 top-[45%] size-[400px] rounded-full bg-[#e7f4ed] blur-[120px]" />
        <div className="relative mx-auto max-w-7xl px-5 pb-16 pt-28 sm:px-8 sm:pb-20 sm:pt-32 lg:px-16 lg:pb-24">
          <Link
            href="/portfolio"
            className="inline-flex items-center gap-2 text-sm font-medium text-[#68778d] transition-colors hover:text-[#347fff]"
          >
            <ArrowIcon className="size-3.5 rotate-180" />
            Back to portfolio
          </Link>

          <div className="mt-9 grid items-center gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12">
            <div className="min-w-0 max-w-xl">
              <p className="inline-flex items-center gap-2 rounded-full border border-[#d8e6ff] bg-white/80 px-3.5 py-2 text-[10px] font-bold tracking-[0.14em] text-[#2869d8] shadow-sm">
                <span className="size-1.5 rounded-full bg-[#54b88e]" />
                WEBSITE DESIGN &amp; DEVELOPMENT
              </p>
              <h1 className="mt-6 text-[clamp(2.6rem,5.2vw,4.35rem)] font-extrabold leading-[0.99] tracking-[-0.065em] text-[#10213a]">
                A better first impression.
                <span className="block bg-gradient-to-r from-[#2869d8] to-[#42a985] bg-clip-text text-transparent">
                  Built to move you forward.
                </span>
              </h1>
              <p className="mt-6 max-w-lg text-base leading-relaxed text-[#68778d] sm:text-[17px]">
                Your website should make it easy to understand what you do and
                what to do next. We design and build responsive websites that
                bring your brand, content and customer journeys together.
              </p>

              <div className="mt-7 flex flex-wrap gap-2">
                {["Responsive design", "Fast, focused builds", "Search-ready foundations"].map(
                  (tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-[#dce4ef] bg-white/80 px-3 py-1.5 text-xs font-medium text-[#52637a]"
                    >
                      {tag}
                    </span>
                  ),
                )}
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Link
                  href="/contact"
                  className="btn-gradient inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm"
                >
                  Discuss your website
                  <ArrowIcon className="size-3.5" />
                </Link>
                <Link
                  href="#approach"
                  className="inline-flex items-center gap-2 rounded-xl border border-[#dce4ef] bg-white/80 px-5 py-3 text-sm font-semibold text-[#10213a] transition-colors hover:border-[#347fff]/40 hover:text-[#347fff]"
                >
                  See what goes into it
                </Link>
              </div>

              <p className="mt-6 text-xs leading-relaxed text-[#8995a5]">
                Clear strategy, thoughtful design and a practical route to launch.
              </p>
            </div>

            <WebsiteConceptPreview />
          </div>
        </div>
      </section>

      <section className="border-y border-[#e0e7f0] bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-16">
          <div className="grid gap-5 md:grid-cols-[0.9fr_1.1fr] md:items-end">
            <div>
              <p className="text-[10px] font-bold tracking-[0.16em] text-[#2869d8]">
                SELECTED WEB &amp; APP PROJECTS
              </p>
              <h2 className="mt-3 text-3xl font-extrabold leading-tight tracking-[-0.05em] text-[#10213a] sm:text-4xl">
                From EV bookings to customer automation.
              </h2>
            </div>
            <p className="max-w-2xl text-sm leading-relaxed text-[#68778d] sm:text-base">
              A mix of full-stack platforms and a sports venue demo. Each
              project highlights its key workflows and technologies without
              making unsupported performance claims.
            </p>
          </div>

          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {websiteProjects.map((project) => (
              <WebsiteProjectCard key={project.number} project={project} />
            ))}
          </div>
        </div>
      </section>

      <section id="approach" className="scroll-mt-24 border-y border-[#e0e7f0] bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-16">
          <div className="grid gap-8 md:grid-cols-[0.8fr_1.2fr] md:items-end">
            <div>
              <p className="text-[10px] font-bold tracking-[0.16em] text-[#2869d8]">
                THE FOUNDATIONS
              </p>
              <h2 className="mt-3 text-3xl font-extrabold leading-tight tracking-[-0.05em] text-[#10213a] sm:text-4xl">
                More than a good-looking homepage.
              </h2>
            </div>
            <p className="max-w-2xl text-sm leading-relaxed text-[#68778d] sm:text-base">
              A useful website connects design decisions to real customer needs.
              Each page has a purpose, works across screen sizes and supports a
              clear next step.
            </p>
          </div>

          <div className="mt-9 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {websitePrinciples.map((principle) => (
              <article
                key={principle.number}
                className="rounded-2xl border border-[#e0e7f0] bg-[#f8fafd] p-5"
              >
                <span className="text-[10px] font-bold tracking-[0.14em] text-[#347fff]">
                  {principle.number}
                </span>
                <h3 className="mt-4 text-base font-bold text-[#10213a]">
                  {principle.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#718096]">
                  {principle.detail}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16 lg:px-16">
          <div className="max-w-xl">
            <p className="text-[10px] font-bold tracking-[0.16em] text-[#2869d8]">
              A PRACTICAL BUILD
            </p>
            <h2 className="mt-3 text-3xl font-extrabold leading-tight tracking-[-0.05em] text-[#10213a] sm:text-4xl">
              The right pieces, working together.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#68778d] sm:text-base">
              From a focused landing page to a larger business website, we shape
              the scope around your goals, content and the way your team works.
            </p>
            <Link
              href="/contact"
              className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-[#10213a] transition-colors hover:text-[#347fff]"
            >
              Talk through your requirements
              <ArrowIcon className="size-3.5" />
            </Link>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            {[
              ["Page planning", "A clear sitemap and page hierarchy shaped around your offer."],
              ["Responsive layouts", "Layouts designed to remain usable on phones, tablets and desktops."],
              ["Content structure", "Headings, calls to action and page sections with a clear purpose."],
              ["Launch essentials", "A considered technical setup, on-page basics and handover."],
            ].map(([title, detail], index) => (
              <article
                key={title}
                className="rounded-2xl border border-[#e0e7f0] bg-white p-5 shadow-[0_8px_24px_rgba(15,23,42,0.035)] sm:p-6"
              >
                <span className="text-[10px] font-bold tracking-[0.14em] text-[#347fff]">
                  0{index + 1}
                </span>
                <h3 className="mt-3 text-base font-bold tracking-tight text-[#10213a]">
                  {title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#718096] sm:text-[13px]">
                  {detail}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#0b1c34] py-16 text-white sm:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-16">
          <div className="grid gap-6 md:grid-cols-[0.8fr_1.2fr] md:items-end">
            <div>
              <p className="text-[10px] font-bold tracking-[0.16em] text-[#80baff]">
                HOW WE WORK
              </p>
              <h2 className="mt-3 text-3xl font-extrabold leading-tight tracking-[-0.05em] sm:text-4xl">
                A clear path from idea to launch.
              </h2>
            </div>
            <p className="max-w-2xl text-sm leading-relaxed text-white/60 sm:text-base">
              You stay close to the work at each stage. We agree what is in
              scope, share progress and make decisions together before launch.
            </p>
          </div>

          <ol className="mt-9 grid overflow-hidden rounded-2xl border border-white/10 sm:grid-cols-2 lg:grid-cols-4">
            {buildSteps.map((step, index) => (
              <li
                key={step.number}
                className={`p-5 sm:p-6 ${index > 0 ? "border-t border-white/10 sm:border-l sm:border-t-0" : ""}`}
              >
                <p className="text-[10px] font-bold tracking-[0.14em] text-[#80baff]">
                  {step.number}
                </p>
                <h3 className="mt-3 text-base font-bold">{step.title}</h3>
                <p className="mt-2 text-xs leading-relaxed text-white/55">
                  {step.detail}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-[#f1f5fa] px-5 py-14 sm:px-8 sm:py-16 lg:px-16">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 rounded-2xl bg-gradient-to-r from-[#12469e] to-[#347fff] px-6 py-8 text-white sm:flex-row sm:items-center sm:justify-between sm:px-9 sm:py-10">
          <div className="max-w-2xl">
            <p className="text-[10px] font-bold tracking-[0.16em] text-white/70">
              READY FOR A BETTER WEBSITE?
            </p>
            <h2 className="mt-3 text-2xl font-extrabold tracking-[-0.04em] sm:text-3xl">
              Let&apos;s make your next step easier.
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-white/75">
              Tell us what your current site needs to do better and we can
              explore the right approach together.
            </p>
          </div>
          <Link
            href="/contact"
            className="inline-flex w-fit shrink-0 items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-[#12469e] transition-colors hover:bg-[#eaf2ff]"
          >
            Start a conversation
            <ArrowIcon className="size-3.5" />
          </Link>
        </div>
      </section>
    </div>
  );
}
