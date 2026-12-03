import Link from "next/link";
import { ArrowIcon } from "@/components/icons/arrow";

const offers = [
  {
    number: "Cover",
    name: "Complete Growth Package",
    detail: "Web, SEO, Google Ads and Meta Ads",
    discount: "40%",
    audience: "Businesses ready for more customers",
  },
  {
    number: "01",
    name: "Web development",
    detail: "A new website for your business",
    discount: "30%",
    audience: "New businesses or an outdated site",
  },
  {
    number: "02",
    name: "SEO + Google Ads",
    detail: "Search visibility and paid traffic",
    discount: "30%",
    audience: "Local firms and trades",
  },
  {
    number: "03",
    name: "Social Boost",
    detail: "Meta ads and campaign graphics",
    discount: "25%",
    audience: "Shops, cafes and local services",
  },
  {
    number: "04",
    name: "App development",
    detail: "A custom app for your customers",
    discount: "25%",
    audience: "Startups and growing businesses",
  },
];

const seasonalOffers = [
  { name: "Black Friday Weekend", offer: "35% off one service", timing: "27-30 Nov" },
  { name: "Christmas Growth Package", offer: "40% off the full package", timing: "Mid-December" },
  { name: "Christmas Trading Boost", offer: "25% off ads + festive graphics", timing: "Until 20 Dec" },
  { name: "12 Days of UVT", offer: "One service offer each day", timing: "December" },
  { name: "New Year, New Website", offer: "30% off + Google Business Profile", timing: "26 Dec-Jan" },
  { name: "Refer a Business", offer: "10% off both next invoices", timing: "All year" },
];

const launchRequirements = [
  "Confirm the offer end date and discount terms.",
  "Define exactly what the Complete Growth Package includes.",
  "Connect an active WhatsApp Business number to the Facebook page.",
  "Choose which seasonal offers need their own creative.",
];

const leadSteps = [
  { number: "01", title: "They tap", detail: "The collection cover or a service tile catches their eye." },
  { number: "02", title: "Chat opens", detail: "WhatsApp opens with the offer name already filled in." },
  { number: "03", title: "You qualify", detail: "Ask about their business, location, website and goal." },
  { number: "04", title: "Lead confirmed", detail: "Agree the next step and log the enquiry and offer." },
];

function WhatsAppMark() {
  return (
    <svg viewBox="0 0 24 24" className="size-4" fill="none" aria-hidden="true">
      <path
        d="M20 11.7a8 8 0 0 1-11.8 7L4 20l1.3-4A8 8 0 1 1 20 11.7Z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M9 8.5c.2-.4.4-.4.7-.4h.4c.2 0 .3.1.4.4l.6 1.4c.1.2.1.4-.1.6l-.5.6c-.2.2-.2.4 0 .6.5.8 1.1 1.4 1.9 1.8.2.1.4.1.6-.1l.7-.8c.2-.2.4-.2.6-.1l1.4.7c.2.1.3.3.2.5-.1.7-.4 1.2-.9 1.5-.5.3-1.2.4-2 .1-1-.3-2.2-1.1-3.1-2-1-.9-1.7-2.1-2-3.1-.2-.7-.1-1.4.2-1.9.2-.3.5-.6.9-.8Z"
        fill="currentColor"
      />
    </svg>
  );
}

function AdCreativePreview() {
  return (
    <div className="mx-auto w-full min-w-0 max-w-[510px]">
      <article
        role="img"
        aria-label="Concept preview of a social media collection ad offering 40 percent off a complete digital growth package"
        className="overflow-hidden rounded-[22px] border border-[#dce4ef] bg-white shadow-[0_26px_70px_rgba(16,33,58,0.16)]"
      >
        <div className="flex items-center gap-3 px-4 py-3.5 sm:px-5">
          <span className="flex size-9 items-center justify-center rounded-full border border-[#dce4ef] bg-[#f7f9fc] text-[10px] font-extrabold text-[#10213a]">
            UVT
          </span>
          <div className="min-w-0">
            <p className="truncate text-xs font-bold text-[#10213a]">UVT Advertising</p>
            <p className="text-[10px] text-[#7a8798]">Ad · Sponsored</p>
          </div>
          <span className="ml-auto rounded-full bg-[#eef8f3] px-2.5 py-1 text-[9px] font-bold tracking-wide text-[#258c66]">
            LOCAL OFFER
          </span>
        </div>

        <div className="relative overflow-hidden bg-[#07101f] px-5 pb-5 pt-4 text-white sm:px-7 sm:pb-6 sm:pt-5">
          <div className="pointer-events-none absolute -right-10 -top-20 size-56 rounded-full bg-[#347fff]/25 blur-[70px]" />
          <div className="relative flex items-center justify-between">
            <span className="text-[9px] font-semibold tracking-[0.18em] text-white/55">
              CHRISTMAS GROWTH PACKAGE
            </span>
            <span className="rounded-full border border-[#6dc3a0]/35 bg-[#6dc3a0]/10 px-2.5 py-1 text-[8px] font-bold tracking-[0.12em] text-[#8de0bc]">
              LIMITED OFFER
            </span>
          </div>

          <div className="relative mt-5 flex flex-wrap items-end gap-x-3">
            <span className="bg-gradient-to-r from-[#4ba7ff] to-[#79d1b1] bg-clip-text text-[76px] font-extrabold leading-[0.83] tracking-[-0.09em] text-transparent sm:text-[92px]">
              40%
            </span>
            <span className="mb-1 rounded-full bg-gradient-to-r from-[#4ba7ff] to-[#79d1b1] px-3 py-1.5 text-sm font-extrabold text-[#07101f]">
              OFF
            </span>
          </div>

          <h2 className="relative mt-4 max-w-[290px] text-[21px] font-extrabold leading-[1.05] tracking-[-0.04em] sm:text-[25px]">
            The Complete Digital Growth Package
          </h2>
          <p className="relative mt-2 max-w-[310px] text-[10px] leading-relaxed text-white/60 sm:text-[11px]">
            Everything your business needs to get found and grow, from one local team.
          </p>

          <div className="relative mt-4 flex flex-wrap gap-1.5">
            {["Web Development", "SEO", "Google Ads", "Meta Ads"].map((item) => (
              <span
                key={item}
                className="rounded-md border border-white/10 bg-white/[0.06] px-2 py-1 text-[8px] font-medium text-white/80"
              >
                {item}
              </span>
            ))}
          </div>

          <div className="relative mt-6 flex items-center gap-2">
            <span className="size-1.5 rounded-full bg-[#64c79e]" />
            <span className="text-[8px] font-medium text-white/45">Stoke-on-Trent + 25 miles</span>
            <span className="ml-auto flex gap-1" aria-hidden="true">
              {[0, 1, 2, 3, 4].map((dot) => (
                <span
                  key={dot}
                  className={`h-1 rounded-full ${dot === 0 ? "w-5 bg-[#55a9ff]" : "w-1 bg-white/25"}`}
                />
              ))}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-3 border-t border-[#e7ebf0] px-4 py-3 sm:px-5">
          <div className="min-w-0 flex-1">
            <p className="text-[9px] text-[#8491a4]">WhatsApp</p>
            <p className="truncate text-[11px] font-bold text-[#10213a]">
              Claim your 40% off package
            </p>
          </div>
          <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[#dcf6e8] px-3 py-2 text-[10px] font-bold text-[#16794e]">
            <WhatsAppMark />
            WhatsApp
          </span>
        </div>

        <div className="grid grid-cols-4 gap-1.5 border-t border-[#e7ebf0] bg-[#f5f7fa] p-2.5 sm:gap-2 sm:p-3">
          {[
            ["30%", "Web"],
            ["30%", "SEO + Ads"],
            ["25%", "Social"],
            ["25%", "Apps"],
          ].map(([discount, label]) => (
            <div
              key={label}
              className="rounded-md bg-[#07101f] px-2 py-2.5 text-white sm:px-2.5 sm:py-3"
            >
              <p className="text-lg font-extrabold leading-none text-[#62b9ff] sm:text-xl">
                {discount}
              </p>
              <p className="mt-1 truncate text-[8px] font-medium text-white/70">{label}</p>
            </div>
          ))}
        </div>
      </article>
      <p className="mt-3 text-center text-[10px] font-medium text-[#7a8798]">
        Collection ad concept · Facebook and Instagram
      </p>
    </div>
  );
}

export function PaidSocialCampaignDetail() {
  return (
    <div className="bg-[#f7f9fc] text-[#10213a]">
      <section className="relative isolate overflow-hidden">
        <div className="pointer-events-none absolute -right-28 -top-32 size-[520px] rounded-full bg-[#dcecff] blur-[110px]" />
        <div className="pointer-events-none absolute -left-40 top-[45%] size-[400px] rounded-full bg-[#e6f4ee] blur-[120px]" />
        <div className="relative mx-auto max-w-7xl px-5 pb-16 pt-28 sm:px-8 sm:pb-20 sm:pt-32 lg:px-16 lg:pb-24">
          <Link
            href="/portfolio"
            className="inline-flex items-center gap-2 text-sm font-medium text-[#68778d] transition-colors hover:text-[#347fff]"
          >
            <ArrowIcon className="size-3.5 rotate-180" />
            Back to portfolio
          </Link>

          <div className="mt-9 grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-10">
            <div className="min-w-0 max-w-xl">
              <p className="inline-flex items-center gap-2 rounded-full border border-[#347fff]/20 bg-white/80 px-3.5 py-2 text-[10px] font-bold tracking-[0.15em] text-[#347fff] shadow-sm">
                <span className="size-1.5 rounded-full bg-[#347fff]" />
                PAID SOCIAL CAMPAIGNS
              </p>
              <h1 className="mt-6 text-[clamp(2.5rem,5vw,4rem)] font-extrabold leading-[0.99] tracking-[-0.065em] text-[#0b1c34]">
                Make the offer
                <span className="block bg-gradient-to-r from-[#347fff] to-[#48a989] bg-clip-text text-transparent">
                  the start of a
                </span>
                real conversation.
              </h1>
              <p className="mt-6 max-w-lg text-base leading-relaxed text-[#68778d] sm:text-[17px]">
                A joined-up Facebook and Instagram campaign: one standout offer,
                service-specific follow-ups, and a simple route from the ad to a
                WhatsApp enquiry.
              </p>

              <div className="mt-7 flex flex-wrap gap-2">
                {["Campaign creative", "Seasonal offers", "WhatsApp leads"].map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-[#dce4ef] bg-white/75 px-3 py-1.5 text-xs font-medium text-[#4b5c72]"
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
                  Plan a campaign
                  <ArrowIcon className="size-3.5" />
                </Link>
                <a
                  href="#offers"
                  className="inline-flex items-center gap-2 rounded-xl border border-[#dce4ef] bg-white/75 px-5 py-3 text-sm font-semibold text-[#10213a] transition-colors hover:border-[#347fff]/40 hover:text-[#347fff]"
                >
                  See the offer plan
                </a>
              </div>

              <div className="mt-9 flex items-center gap-3 border-t border-[#dce4ef] pt-5">
                <div className="flex -space-x-2">
                  <span className="flex size-8 items-center justify-center rounded-full border-2 border-[#f7f9fc] bg-[#e4efff] text-[9px] font-bold text-[#347fff]">
                    FB
                  </span>
                  <span className="flex size-8 items-center justify-center rounded-full border-2 border-[#f7f9fc] bg-[#f2e8ff] text-[9px] font-bold text-[#8157be]">
                    IG
                  </span>
                  <span className="flex size-8 items-center justify-center rounded-full border-2 border-[#f7f9fc] bg-[#e1f5ea] text-[#218553]">
                    <WhatsAppMark />
                  </span>
                </div>
                <p className="text-xs leading-relaxed text-[#7a8798]">
                  Creative, offer and enquiry journey
                  <span className="block font-semibold text-[#4b5c72]">planned as one campaign</span>
                </p>
              </div>
            </div>

            <AdCreativePreview />
          </div>
        </div>
      </section>

      <section id="offers" className="scroll-mt-20 bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-16">
          <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-[10px] font-bold tracking-[0.17em] text-[#347fff]">
                THE OFFER STRUCTURE
              </p>
              <h2 className="mt-3 text-3xl font-extrabold tracking-[-0.05em] text-[#0b1c34] sm:text-4xl">
                One big promise. Clear ways in.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#68778d] sm:text-base">
                Lead with the complete package, then give people smaller offers
                that match what they need most.
              </p>
            </div>
            <span className="w-fit rounded-full bg-[#eef5ff] px-3.5 py-2 text-[11px] font-semibold text-[#347fff]">
              OFFER CONCEPT
            </span>
          </div>

          <div className="mt-9 overflow-x-auto rounded-2xl border border-[#e3e9f1]">
            <table className="w-full min-w-[690px] border-collapse text-left">
              <thead className="bg-[#f4f7fb]">
                <tr className="text-[10px] font-bold uppercase tracking-[0.13em] text-[#718096]">
                  <th scope="col" className="px-5 py-4">Offer</th>
                  <th scope="col" className="px-5 py-4">What&apos;s included</th>
                  <th scope="col" className="px-5 py-4">Discount</th>
                  <th scope="col" className="px-5 py-4">Best for</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#e8edf3]">
                {offers.map((offer, index) => (
                  <tr key={offer.number} className={index === 0 ? "bg-[#f7fbff]" : "bg-white"}>
                    <th scope="row" className="whitespace-nowrap px-5 py-4 text-sm font-bold text-[#10213a]">
                      <span className="mr-3 inline-block min-w-8 text-[10px] font-bold tracking-wide text-[#347fff]">
                        {offer.number}
                      </span>
                      {offer.name}
                    </th>
                    <td className="px-5 py-4 text-sm text-[#68778d]">{offer.detail}</td>
                    <td className="px-5 py-4">
                      <span className="rounded-md bg-[#eaf7f0] px-2.5 py-1.5 text-xs font-extrabold text-[#258c66]">
                        {offer.discount}
                      </span>
                    </td>
                    <td className="px-5 py-4 text-sm text-[#68778d]">{offer.audience}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-xs leading-relaxed text-[#8995a5]">
            Final discounts, package scope and terms should be confirmed before any offer goes live.
          </p>
        </div>
      </section>

      <section className="bg-[#f1f5fa] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-16">
          <div className="max-w-2xl">
            <p className="text-[10px] font-bold tracking-[0.17em] text-[#347fff]">
              CAMPAIGN CALENDAR
            </p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-[-0.05em] text-[#0b1c34] sm:text-4xl">
              Keep the momentum going.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#68778d] sm:text-base">
              A suggested sequence of timely promotions, spaced out so each one
              has room to stand on its own.
            </p>
          </div>

          <div className="mt-9 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {seasonalOffers.map((offer, index) => (
              <article
                key={offer.name}
                className="relative overflow-hidden rounded-xl border border-[#e0e7f0] bg-white p-5 shadow-[0_6px_20px_rgba(15,23,42,0.035)]"
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="text-[10px] font-bold tracking-[0.12em] text-[#347fff]">
                    0{index + 1}
                  </span>
                  <span className="rounded-full bg-[#f1f5fa] px-2.5 py-1 text-[10px] font-semibold text-[#718096]">
                    {offer.timing}
                  </span>
                </div>
                <h3 className="mt-5 text-base font-bold tracking-tight text-[#10213a]">
                  {offer.name}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#68778d]">{offer.offer}</p>
              </article>
            ))}
          </div>

          <div className="mt-5 flex flex-col gap-2 rounded-xl border border-[#cfe0f8] bg-[#e9f2ff] px-5 py-4 sm:flex-row sm:items-center">
            <span className="shrink-0 text-[10px] font-bold tracking-[0.12em] text-[#347fff]">
              SUGGESTED ORDER
            </span>
            <p className="text-xs leading-relaxed text-[#4b5c72] sm:ml-3 sm:text-sm">
              Black Friday first, then the Christmas package, a shop-focused boost
              in early December, and the website offer after Christmas. One offer per client.
            </p>
          </div>
        </div>
      </section>

      <section className="overflow-hidden bg-[#081629] py-16 text-white sm:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-16">
          <div className="max-w-2xl">
            <p className="text-[10px] font-bold tracking-[0.17em] text-[#70b8ff]">
              FROM TAP TO LEAD
            </p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-[-0.05em] sm:text-4xl">
              Make the next step feel easy.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-white/60 sm:text-base">
              The ad sets the expectation. A pre-filled WhatsApp message carries
              the offer into a real conversation.
            </p>
          </div>

          <ol className="mt-9 grid overflow-hidden rounded-2xl border border-white/10 sm:grid-cols-2 lg:grid-cols-4">
            {leadSteps.map((step, index) => (
              <li
                key={step.number}
                className={`p-5 sm:p-6 ${index > 0 ? "border-t border-white/10 sm:border-l sm:border-t-0" : ""}`}
              >
                <p className="text-[10px] font-bold tracking-[0.14em] text-[#70b8ff]">
                  {step.number}
                </p>
                <h3 className="mt-3 text-base font-bold">{step.title}</h3>
                <p className="mt-2 text-xs leading-relaxed text-white/55">{step.detail}</p>
              </li>
            ))}
          </ol>

          <div className="mt-5 grid gap-5 rounded-2xl border border-white/10 bg-white/[0.04] p-5 sm:p-7 md:grid-cols-[1.1fr_0.9fr] md:items-center">
            <div>
              <p className="text-[10px] font-bold tracking-[0.14em] text-[#70b8ff]">
                SAMPLE WHATSAPP FLOW
              </p>
              <div className="mt-4 max-w-lg space-y-3">
                <p className="ml-auto w-fit max-w-[95%] rounded-2xl rounded-br-sm bg-[#d8f3e5] px-4 py-3 text-xs leading-relaxed text-[#1c4433]">
                  Hi UVT, I saw your Christmas offer. I&apos;m interested in the
                  40% Complete Growth Package.
                </p>
                <p className="w-fit max-w-[95%] rounded-2xl rounded-bl-sm border border-white/10 bg-white/[0.08] px-4 py-3 text-xs leading-relaxed text-white/80">
                  Thanks for getting in touch. What&apos;s your business called,
                  where are you based, and what would you like help with?
                </p>
              </div>
            </div>
            <div className="rounded-xl border border-white/10 bg-[#07101f] p-5">
              <p className="text-[10px] font-bold tracking-[0.13em] text-white/45">
                MEASURE WHAT MATTERS
              </p>
              <div className="mt-4 grid grid-cols-2 gap-2">
                {["Chats started", "Cost per chat", "Confirmed leads", "Cost per lead"].map((metric) => (
                  <span
                    key={metric}
                    className="rounded-lg border border-white/10 bg-white/[0.04] px-3 py-3 text-xs font-medium text-white/80"
                  >
                    {metric}
                  </span>
                ))}
              </div>
              <p className="mt-4 text-[11px] leading-relaxed text-white/45">
                Log the business, town, service, agreed call time, offer and date for each confirmed lead.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-8 md:grid-cols-[1fr_0.85fr] md:items-start lg:px-16">
          <div>
            <p className="text-[10px] font-bold tracking-[0.17em] text-[#347fff]">
              READY FOR LAUNCH
            </p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-[-0.05em] text-[#0b1c34] sm:text-4xl">
              A few details make a stronger campaign.
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#68778d] sm:text-base">
              Confirm these essentials before the creative goes live, so the
              offer is clear and the enquiry path works end to end.
            </p>

            <ul className="mt-7 space-y-4">
              {launchRequirements.map((requirement) => (
                <li key={requirement} className="flex items-start gap-3 text-sm leading-relaxed text-[#4b5c72]">
                  <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-[#eaf7f0] text-[#258c66]">
                    <svg viewBox="0 0 12 12" className="size-3" fill="none" aria-hidden="true">
                      <path
                        d="m2.5 6.2 2.4 2.4 4.6-5"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                  {requirement}
                </li>
              ))}
            </ul>
          </div>

          <aside className="rounded-2xl border border-[#e0e7f0] bg-[#f7f9fc] p-6 sm:p-7">
            <p className="text-[10px] font-bold tracking-[0.14em] text-[#347fff]">
              CAMPAIGN SETUP
            </p>
            <dl className="mt-5 divide-y divide-[#e0e7f0]">
              {[
                ["Creative format", "Collection ad, 1080 x 1080 images"],
                ["Platforms", "Facebook and Instagram"],
                ["Target area", "Stoke-on-Trent + 25 miles"],
                ["Enquiry CTA", "WhatsApp with offer pre-filled"],
              ].map(([term, description]) => (
                <div key={term} className="grid grid-cols-[0.8fr_1.2fr] gap-3 py-3 first:pt-0 last:pb-0">
                  <dt className="text-xs font-semibold text-[#4b5c72]">{term}</dt>
                  <dd className="text-xs leading-relaxed text-[#718096]">{description}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-5 rounded-lg bg-white px-4 py-3 text-xs leading-relaxed text-[#718096]">
              If Ads Manager does not support a WhatsApp button for the collection,
              use the same creative as a swipeable carousel.
            </p>
          </aside>
        </div>
      </section>

      <section className="bg-[#f1f5fa] px-5 py-14 sm:px-8 sm:py-16 lg:px-16">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 rounded-2xl bg-[#0b1c34] px-6 py-8 text-white sm:flex-row sm:items-center sm:justify-between sm:px-9 sm:py-10">
          <div className="max-w-2xl">
            <p className="text-[10px] font-bold tracking-[0.16em] text-[#70b8ff]">
              YOUR NEXT CAMPAIGN
            </p>
            <h2 className="mt-3 text-2xl font-extrabold tracking-[-0.04em] sm:text-3xl">
              Have an offer worth sharing?
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-white/60">
              Let&apos;s shape the creative, promotion and lead journey around it.
            </p>
          </div>
          <Link
            href="/contact"
            className="btn-gradient inline-flex w-fit shrink-0 items-center gap-2 rounded-xl px-5 py-3 text-sm"
          >
            Talk to our team
            <ArrowIcon className="size-3.5" />
          </Link>
        </div>
      </section>
    </div>
  );
}
