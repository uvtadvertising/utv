import Link from "next/link";
import { ArrowIcon } from "@/components/icons/arrow";

const designCapabilities = [
  {
    number: "01",
    title: "Research & user journeys",
    description:
      "Understand the people, needs and context behind the product before deciding what to build.",
  },
  {
    number: "02",
    title: "Structure & wireframes",
    description:
      "Shape information and key flows into clear, low-friction screen layouts.",
  },
  {
    number: "03",
    title: "Interface design",
    description:
      "Create polished, responsive UI that feels consistent across screens and devices.",
  },
  {
    number: "04",
    title: "Prototyping",
    description:
      "Connect the screens into a clickable experience that is easy to review and test.",
  },
  {
    number: "05",
    title: "Usability & accessibility",
    description:
      "Review hierarchy, contrast, language and interactions to make the experience more inclusive.",
  },
  {
    number: "06",
    title: "Design systems & handoff",
    description:
      "Document reusable components and share practical design specifications with your team.",
  },
];

const processSteps = [
  {
    number: "01",
    title: "Discover",
    detail: "Align on the problem, audience, goals and constraints.",
  },
  {
    number: "02",
    title: "Define",
    detail: "Map the information, user journeys and success criteria.",
  },
  {
    number: "03",
    title: "Design",
    detail: "Explore wireframes, visual direction and interactive prototypes.",
  },
  {
    number: "04",
    title: "Refine",
    detail: "Review feedback, improve usability and prepare the handoff.",
  },
];

type ConceptPhoneProps = {
  screen: "discover" | "schedule" | "confirmed";
  className?: string;
};

function ConceptPhone({ screen, className = "" }: ConceptPhoneProps) {
  return (
    <div
      className={`mx-auto w-full max-w-[170px] rounded-[1.45rem] border-[3px] border-[#13264a] bg-white p-2.5 shadow-[0_16px_30px_rgba(7,22,50,0.22)] ${className}`}
    >
      <div className="flex items-center justify-between px-1 text-[6px] font-bold text-[#233958]">
        <span>9:41</span>
        <span className="flex items-center gap-1" aria-hidden="true">
          <span className="h-1 w-2 rounded-sm bg-[#233958]" />
          <span className="h-1 w-3 rounded-sm border border-[#233958]" />
        </span>
      </div>

      <div className="mt-2.5 flex items-center gap-1.5">
        <span className="flex size-5 items-center justify-center rounded-md bg-[#e6efff] text-[8px] font-extrabold text-[#2869d8]">
          S
        </span>
        <span className="text-[8px] font-extrabold tracking-tight text-[#13264a]">
          studio
        </span>
        <span className="ml-auto flex size-5 items-center justify-center rounded-full bg-[#f0f3f8] text-[7px] text-[#62738d]">
          A
        </span>
      </div>

      {screen === "discover" ? (
        <div className="mt-3">
          <p className="text-[5px] font-bold tracking-[0.12em] text-[#8795a9]">
            FIND YOUR NEXT STEP
          </p>
          <h3 className="mt-1 text-[11px] font-extrabold leading-tight tracking-tight text-[#13264a]">
            What would you like to work on?
          </h3>
          <div className="mt-2 rounded-md bg-[#f3f6fb] px-2 py-1.5 text-[6px] text-[#94a0b1]">
            Search services
          </div>
          <p className="mt-2.5 text-[6px] font-bold text-[#13264a]">Explore services</p>
          <div className="mt-1.5 grid grid-cols-2 gap-1">
            {[
              ["Strategy", "bg-[#e9f0ff]"],
              ["Product", "bg-[#e8f6f1]"],
              ["Design", "bg-[#f7efff]"],
              ["Support", "bg-[#fff3e8]"],
            ].map(([label, color]) => (
              <div key={label} className={`rounded-md ${color} p-1.5`}>
                <span className="block size-3 rounded bg-white/80" />
                <p className="mt-1 text-[6px] font-bold text-[#354964]">{label}</p>
              </div>
            ))}
          </div>
          <div className="mt-2 rounded-md border border-[#edf0f5] p-1.5">
            <p className="text-[5px] text-[#8492a7]">RECOMMENDED</p>
            <p className="mt-0.5 text-[6px] font-bold text-[#13264a]">
              Product discovery session
            </p>
            <p className="mt-0.5 text-[5px] text-[#8492a7]">30 min · Online</p>
          </div>
        </div>
      ) : null}

      {screen === "schedule" ? (
        <div className="mt-3">
          <p className="text-[5px] font-bold tracking-[0.12em] text-[#8795a9]">
            PRODUCT DISCOVERY
          </p>
          <h3 className="mt-1 text-[11px] font-extrabold leading-tight tracking-tight text-[#13264a]">
            Choose a time
          </h3>
          <p className="mt-1 text-[6px] leading-relaxed text-[#8492a7]">
            Pick a slot that works for you.
          </p>
          <p className="mt-3 text-[6px] font-bold text-[#13264a]">This week</p>
          <div className="mt-1.5 grid grid-cols-4 gap-1">
            {[
              ["MON", "10"],
              ["TUE", "11"],
              ["WED", "12"],
              ["THU", "13"],
            ].map(([day, date], index) => (
              <div
                key={day}
                className={`rounded-md px-1 py-1.5 text-center ${
                  index === 1 ? "bg-[#226ce5] text-white" : "bg-[#f3f6fb] text-[#536782]"
                }`}
              >
                <p className="text-[5px]">{day}</p>
                <p className="mt-0.5 text-[7px] font-bold">{date}</p>
              </div>
            ))}
          </div>
          <p className="mt-3 text-[6px] font-bold text-[#13264a]">Available times</p>
          <div className="mt-1.5 grid grid-cols-2 gap-1">
            {["10:30 AM", "12:00 PM", "2:30 PM", "4:00 PM"].map((time, index) => (
              <span
                key={time}
                className={`rounded-md border px-1 py-1.5 text-center text-[5px] font-semibold ${
                  index === 1
                    ? "border-[#226ce5] bg-[#edf4ff] text-[#226ce5]"
                    : "border-[#e8edf4] text-[#536782]"
                }`}
              >
                {time}
              </span>
            ))}
          </div>
          <span className="mt-3 block rounded-md bg-[#226ce5] py-2 text-center text-[6px] font-bold text-white">
            Continue
          </span>
        </div>
      ) : null}

      {screen === "confirmed" ? (
        <div className="mt-3 flex min-h-[220px] flex-col items-center justify-center text-center">
          <span className="flex size-9 items-center justify-center rounded-full bg-[#e6f7ef] text-base font-bold text-[#27875d]">
            ✓
          </span>
          <p className="mt-3 text-[5px] font-bold tracking-[0.12em] text-[#27875d]">
            BOOKING CONFIRMED
          </p>
          <h3 className="mt-1 text-[11px] font-extrabold leading-tight tracking-tight text-[#13264a]">
            You&apos;re all set.
          </h3>
          <p className="mt-1 max-w-[100px] text-[6px] leading-relaxed text-[#8492a7]">
            Your discovery session is in the calendar.
          </p>
          <div className="mt-3 w-full rounded-md bg-[#f4f7fb] p-2 text-left">
            <p className="text-[5px] text-[#8492a7]">SESSION</p>
            <p className="mt-0.5 text-[6px] font-bold text-[#13264a]">
              Product discovery
            </p>
            <p className="mt-1 text-[5px] text-[#687b99]">Tue, 11 · 12:00 PM</p>
          </div>
          <span className="mt-3 block w-full rounded-md border border-[#e5ebf3] py-1.5 text-[6px] font-bold text-[#426181]">
            View booking
          </span>
        </div>
      ) : null}

      <div className="mt-3 flex justify-center border-t border-[#edf0f5] pt-2">
        <span className="h-1 w-9 rounded-full bg-[#d5dce7]" />
      </div>
    </div>
  );
}

function ProductFlowPreview() {
  return (
    <div
      role="img"
      aria-label="Illustrative three-screen product flow showing service discovery, choosing an appointment time, and booking confirmation"
      className="relative overflow-hidden rounded-[26px] border border-[#d9e3f2] bg-gradient-to-br from-[#e7f0ff] via-[#f2f6fc] to-[#e9f5ef] p-4 shadow-[0_22px_55px_rgba(19,43,83,0.12)] sm:p-6"
    >
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="text-[8px] font-bold tracking-[0.15em] text-[#2869d8]">
            PRODUCT FLOW PREVIEW
          </p>
          <p className="mt-1 text-[10px] font-semibold text-[#71819a]">
            Illustrative interface concept
          </p>
        </div>
        <span className="rounded-full border border-white/80 bg-white/70 px-2.5 py-1 text-[8px] font-bold text-[#2869d8]">
          MOBILE UI
        </span>
      </div>

      <div className="mt-5 grid grid-cols-2 items-start gap-2 sm:grid-cols-3 sm:gap-3">
        <ConceptPhone screen="discover" />
        <ConceptPhone screen="schedule" className="mt-5" />
        <ConceptPhone screen="confirmed" className="hidden sm:block sm:mt-2" />
      </div>

      <div className="mt-4 flex items-center justify-center gap-2 text-[8px] font-semibold text-[#647891]">
        <span>Discover</span>
        <span className="text-[#347fff]">→</span>
        <span>Choose</span>
        <span className="text-[#347fff]">→</span>
        <span>Confirm</span>
      </div>
    </div>
  );
}

export function UiUxDesignDetail() {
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
                UI/UX DESIGN · PRODUCT THINKING
              </p>
              <h1 className="mt-6 text-[clamp(2.6rem,5.2vw,4.35rem)] font-extrabold leading-[0.99] tracking-[-0.065em] text-[#10213a]">
                Thoughtful products.
                <span className="block bg-gradient-to-r from-[#2869d8] to-[#42a985] bg-clip-text text-transparent">
                  Effortless journeys.
                </span>
              </h1>
              <p className="mt-6 max-w-lg text-base leading-relaxed text-[#68778d] sm:text-[17px]">
                We turn complex ideas into clear digital experiences through
                user journeys, considered interfaces and prototypes that make
                the next step feel natural.
              </p>

              <div className="mt-7 flex flex-wrap gap-2">
                {["User journeys", "Interface design", "Interactive prototypes"].map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-[#dce4ef] bg-white/80 px-3 py-1.5 text-xs font-medium text-[#52637a]"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Link
                  href="/contact"
                  className="btn-gradient inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm"
                >
                  Start a design project
                  <ArrowIcon className="size-3.5" />
                </Link>
                <Link
                  href="#process"
                  className="inline-flex items-center gap-2 rounded-xl border border-[#dce4ef] bg-white/80 px-5 py-3 text-sm font-semibold text-[#10213a] transition-colors hover:border-[#347fff]/40 hover:text-[#347fff]"
                >
                  See the process
                </Link>
              </div>

              <p className="mt-6 text-xs leading-relaxed text-[#8995a5]">
                From first sketch to a clickable, developer-ready prototype.
              </p>
            </div>

            <ProductFlowPreview />
          </div>
        </div>
      </section>

      <section className="border-y border-[#e0e7f0] bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-16">
          <div className="grid gap-8 md:grid-cols-[0.8fr_1.2fr] md:items-end">
            <div>
              <p className="text-[10px] font-bold tracking-[0.16em] text-[#2869d8]">
                THE EXPERIENCE
              </p>
              <h2 className="mt-3 text-3xl font-extrabold leading-tight tracking-[-0.05em] text-[#10213a] sm:text-4xl">
                Make the next step obvious.
              </h2>
            </div>
            <p className="max-w-2xl text-sm leading-relaxed text-[#68778d] sm:text-base">
              A useful product does more than look polished. It helps people
              understand where they are, what they can do and what happens next.
            </p>
          </div>

          <div className="mt-9 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {[
              ["Discover", "Find the right service without searching through clutter."],
              ["Understand", "See the important details before making a decision."],
              ["Complete", "Move through forms and actions with less friction."],
              ["Return", "Pick up where you left off with a consistent experience."],
            ].map(([title, detail], index) => (
              <article
                key={title}
                className="relative overflow-hidden rounded-2xl border border-[#e0e7f0] bg-[#f8fafd] p-5"
              >
                <span className="text-[10px] font-bold tracking-[0.14em] text-[#347fff]">
                  0{index + 1}
                </span>
                <h3 className="mt-4 text-base font-bold text-[#10213a]">{title}</h3>
                <p className="mt-2 text-xs leading-relaxed text-[#718096]">{detail}</p>
                {index < 3 ? (
                  <span className="absolute right-4 top-5 text-sm text-[#9cbcf0]" aria-hidden="true">
                    →
                  </span>
                ) : null}
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-16">
          <div className="max-w-2xl">
            <p className="text-[10px] font-bold tracking-[0.16em] text-[#2869d8]">
              WHAT WE DO
            </p>
            <h2 className="mt-3 text-3xl font-extrabold leading-tight tracking-[-0.05em] text-[#10213a] sm:text-4xl">
              The detail behind a better experience.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#68778d] sm:text-base">
              A joined-up design process connects what people need with what
              your product needs to achieve.
            </p>
          </div>

          <div className="mt-9 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {designCapabilities.map((capability) => (
              <article
                key={capability.number}
                className="rounded-2xl border border-[#e0e7f0] bg-white p-5 shadow-[0_8px_24px_rgba(15,23,42,0.035)] sm:p-6"
              >
                <p className="text-[10px] font-bold tracking-[0.14em] text-[#347fff]">
                  {capability.number}
                </p>
                <h3 className="mt-4 text-base font-bold tracking-tight text-[#10213a]">
                  {capability.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#718096] sm:text-[13px]">
                  {capability.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="process" className="scroll-mt-24 bg-[#0b1c34] py-16 text-white sm:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-16">
          <div className="grid gap-6 md:grid-cols-[0.8fr_1.2fr] md:items-end">
            <div>
              <p className="text-[10px] font-bold tracking-[0.16em] text-[#80baff]">
                HOW WE WORK
              </p>
              <h2 className="mt-3 text-3xl font-extrabold leading-tight tracking-[-0.05em] sm:text-4xl">
                From open questions to clear screens.
              </h2>
            </div>
            <p className="max-w-2xl text-sm leading-relaxed text-white/60 sm:text-base">
              The right process stays flexible. We bring the right people into
              the conversation early, then test ideas before polishing details.
            </p>
          </div>

          <ol className="mt-9 grid overflow-hidden rounded-2xl border border-white/10 sm:grid-cols-2 lg:grid-cols-4">
            {processSteps.map((step, index) => (
              <li
                key={step.number}
                className={`p-5 sm:p-6 ${index > 0 ? "border-t border-white/10 sm:border-l sm:border-t-0" : ""}`}
              >
                <p className="text-[10px] font-bold tracking-[0.14em] text-[#80baff]">
                  {step.number}
                </p>
                <h3 className="mt-3 text-base font-bold">{step.title}</h3>
                <p className="mt-2 text-xs leading-relaxed text-white/55">{step.detail}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-[#f1f5fa] px-5 py-14 sm:px-8 sm:py-16 lg:px-16">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 rounded-2xl bg-gradient-to-r from-[#12469e] to-[#347fff] px-6 py-8 text-white sm:flex-row sm:items-center sm:justify-between sm:px-9 sm:py-10">
          <div className="max-w-2xl">
            <p className="text-[10px] font-bold tracking-[0.16em] text-white/70">
              HAVE AN IDEA WORTH MAKING SIMPLE?
            </p>
            <h2 className="mt-3 text-2xl font-extrabold tracking-[-0.04em] sm:text-3xl">
              Let&apos;s design a better way forward.
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-white/75">
              Tell us what you are building and where the experience needs to improve.
            </p>
          </div>
          <Link
            href="/contact"
            className="inline-flex w-fit shrink-0 items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-[#12469e] transition-colors hover:bg-[#eaf2ff]"
          >
            Talk to our team
            <ArrowIcon className="size-3.5" />
          </Link>
        </div>
      </section>
    </div>
  );
}
