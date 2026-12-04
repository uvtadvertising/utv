"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { ArrowIcon } from "@/components/icons/arrow";
import { serviceAreas } from "@/content/agency";
import { services } from "@/content/services";
import { siteConfig } from "@/lib/site";
import { cn } from "@/lib/utils";

const featuredServices = services.slice(0, 4);

const navIcons: Record<string, ReactNode> = {
  "/": (
    <path d="M4 11l8-7 8 7v9H4v-9z" stroke="currentColor" strokeWidth="1.75" strokeLinejoin="round" />
  ),
  "/about": (
    <path d="M12 12a4 4 0 100-8 4 4 0 000 8zM4 20a8 8 0 0116 0" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
  ),
  "/services": (
    <path d="M4 7h16M4 12h10M4 17h7" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
  ),
  "/portfolio": (
    <path d="M4 8h16v11H4V8zm3-4h10l1 4H6l1-4z" stroke="currentColor" strokeWidth="1.75" strokeLinejoin="round" />
  ),
  "/blog": (
    <path d="M6 4h12v16H6V4zm3 4h6M9 12h6M9 16h4" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
  ),
  "/charity-digital-support-staffordshire": (
    <path d="M12 20s-7-4.4-7-10a4 4 0 017-2.6A4 4 0 0119 10c0 5.6-7 10-7 10z" stroke="currentColor" strokeWidth="1.75" strokeLinejoin="round" />
  ),
  "/faq": (
    <path d="M12 17h.01M9.5 9a2.5 2.5 0 115 0c0 2-2.5 2-2.5 4" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
  ),
  "/contact": (
    <path d="M4 6h16v12H4V6zm0 0l8 7 8-7" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
  ),
};

function isActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function Header() {
  const pathname = usePathname();
  const hasLightHero =
    pathname === "/services/paid-social-campaigns" ||
    pathname === "/services/seo" ||
    pathname === "/services/ui-ux-design" ||
    pathname === "/services/web-development";
  const reduce = useReducedMotion();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [areasOpen, setAreasOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [mobileAreasOpen, setMobileAreasOpen] = useState(false);
  const servicesCloseTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const servicesButtonRef = useRef<HTMLButtonElement>(null);

  const areasActive = serviceAreas.some((area) => isActive(pathname, area.href));

  function showServices() {
    if (servicesCloseTimer.current) clearTimeout(servicesCloseTimer.current);
    setServicesOpen(true);
  }

  function hideServices() {
    if (servicesCloseTimer.current) clearTimeout(servicesCloseTimer.current);
    servicesCloseTimer.current = setTimeout(() => setServicesOpen(false), 140);
  }

  function showAreas() {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setAreasOpen(true);
  }

  function hideAreas() {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setAreasOpen(false), 140);
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
    setServicesOpen(false);
    setAreasOpen(false);
    setMobileServicesOpen(false);
    setMobileAreasOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div
        className={cn(
          "border-b transition-[background-color,border-color,backdrop-filter] duration-300",
          scrolled || open || servicesOpen || areasOpen || hasLightHero
            ? "border-white/10 bg-background/80 backdrop-blur-xl"
            : "border-transparent bg-transparent",
        )}
      >
        <div className="mx-auto flex w-full max-w-7xl items-center justify-between gap-4 px-5 py-4 md:px-8 lg:px-16">
          <Link href="/" className="relative block h-12 w-[180px] shrink-0 sm:h-14 sm:w-[220px]" onClick={() => setOpen(false)}>
            <Image src="/images/Logo.png" alt="UVT Advertising" fill priority className="object-contain object-left" sizes="200px" />
          </Link>

          <nav className="hidden items-center gap-1 rounded-full border border-white/8 bg-white/[0.04] p-1.5 lg:flex" aria-label="Primary">
            {siteConfig.nav.map((item) => {
              if (item.href === "/services") {
                return (
                  <div
                    key={item.href}
                    className="relative"
                    onMouseEnter={showServices}
                    onMouseLeave={hideServices}
                    onFocus={showServices}
                    onBlur={(event) => {
                      const nextTarget = event.relatedTarget;
                      if (!(nextTarget instanceof Node) || !event.currentTarget.contains(nextTarget)) {
                        hideServices();
                      }
                    }}
                    onKeyDown={(event) => {
                      if (event.key === "Escape") {
                        setServicesOpen(false);
                        servicesButtonRef.current?.focus();
                      }
                    }}
                  >
                    <button
                      ref={servicesButtonRef}
                      type="button"
                      aria-expanded={servicesOpen}
                      aria-controls="services-dropdown"
                      onClick={() => setServicesOpen(true)}
                      className={cn(
                        "inline-flex items-center gap-1 rounded-full px-4 py-2 text-sm font-medium transition-colors",
                        isActive(pathname, item.href) || servicesOpen
                          ? "bg-white/10 text-foreground"
                          : "text-muted hover:bg-white/5 hover:text-foreground",
                      )}
                    >
                      {item.label}
                      <svg viewBox="0 0 12 12" className={cn("size-3 transition-transform", servicesOpen && "rotate-180")} fill="none" aria-hidden>
                        <path d="M3 4.5L6 7.5L9 4.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                      </svg>
                    </button>
                    <AnimatePresence>
                      {servicesOpen && (
                        <motion.div
                          id="services-dropdown"
                          initial={reduce ? { opacity: 1 } : { opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 6 }}
                          className="absolute left-1/2 top-full z-50 w-[30rem] max-w-[calc(100vw-2rem)] -translate-x-1/2 pt-3"
                          onMouseEnter={showServices}
                          onMouseLeave={hideServices}
                        >
                          <div className="overflow-hidden rounded-[1.4rem] border border-white/10 bg-[#0c1424] p-3.5 shadow-[0_24px_70px_rgba(0,0,0,0.5)] sm:p-4">
                            <div className="mb-3 flex items-end justify-between gap-4 px-1">
                              <div>
                                <p className="text-[9px] font-bold tracking-[0.16em] text-accent">WHAT WE DO</p>
                                <p className="mt-1 text-sm font-semibold text-foreground">Find the right service</p>
                              </div>
                              <span className="hidden text-[11px] text-muted sm:block">Built around your next step</span>
                            </div>
                            <div className="grid grid-cols-2 gap-2">
                              {featuredServices.map((service) => (
                                <Link
                                  key={service.slug}
                                  href={`/services/${service.slug}`}
                                  onClick={() => setServicesOpen(false)}
                                  className="group flex min-w-0 items-center gap-2.5 rounded-xl border border-white/[0.08] bg-[#111d31] p-2.5 transition-colors hover:border-accent/30 hover:bg-[#172b45]"
                                >
                                  <span className="flex size-8 shrink-0 items-center justify-center rounded-lg border border-accent/15 bg-accent/10 text-base">
                                    {service.icon}
                                  </span>
                                  <span className="min-w-0">
                                    <span className="block text-[13px] font-semibold leading-snug text-foreground transition-colors group-hover:text-accent">
                                      {service.title}
                                    </span>
                                    <span className="mt-1 block text-[10px] leading-snug text-muted">
                                      {service.tags.slice(0, 2).join(" · ")}
                                    </span>
                                  </span>
                                </Link>
                              ))}
                            </div>
                            <Link
                              href="/services"
                              onClick={() => setServicesOpen(false)}
                              className="mt-2.5 flex items-center justify-between rounded-xl border border-accent/20 bg-[#14243a] px-3.5 py-2.5 text-[13px] font-semibold text-foreground transition-colors hover:border-accent/35 hover:bg-[#1a304a]"
                            >
                              View all services
                              <ArrowIcon className="size-3.5 text-accent" />
                            </Link>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              }

              if (item.href === "/contact") {
                return (
                  <div key="areas-and-contact" className="flex items-center gap-1">
                    <div className="relative" onMouseEnter={showAreas} onMouseLeave={hideAreas}>
                      <button
                        type="button"
                        className={cn(
                          "inline-flex cursor-pointer items-center gap-1 rounded-full px-4 py-2 text-sm font-medium",
                          areasActive || areasOpen ? "bg-white/10 text-foreground" : "text-muted hover:bg-white/5 hover:text-foreground",
                        )}
                        aria-expanded={areasOpen}
                      >
                        Service Areas
                        <svg viewBox="0 0 12 12" className={cn("size-3 transition-transform", areasOpen && "rotate-180")} fill="none" aria-hidden>
                          <path d="M3 4.5L6 7.5L9 4.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                        </svg>
                      </button>
                      <AnimatePresence>
                        {areasOpen && (
                          <motion.div
                            initial={reduce ? { opacity: 1 } : { opacity: 0, y: 8 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: 6 }}
                            className="absolute left-1/2 top-full z-50 w-64 -translate-x-1/2 pt-3"
                            onMouseEnter={showAreas}
                            onMouseLeave={hideAreas}
                          >
                            <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#0c1424]/95 p-2 shadow-[0_20px_50px_rgba(0,0,0,0.45)] backdrop-blur-xl">
                              {serviceAreas.map((area) => (
                                <Link
                                  key={area.href}
                                  href={area.href}
                                  className="block rounded-xl px-3 py-2.5 text-sm font-semibold text-foreground transition-colors hover:bg-accent/10 hover:text-accent"
                                  onClick={() => setAreasOpen(false)}
                                >
                                  {area.label}
                                </Link>
                              ))}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </div>
                );
              }

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "rounded-full px-4 py-2 text-sm font-medium",
                    isActive(pathname, item.href) ? "bg-white/10 text-foreground" : "text-muted hover:bg-white/5 hover:text-foreground",
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2.5">
            <Link href="/contact" className="btn-gradient hidden items-center gap-2 rounded-full px-5 py-2.5 text-sm sm:inline-flex">
              Get a Free Quote
              <ArrowIcon className="size-3" />
            </Link>
            <button
              type="button"
              className="inline-flex size-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-foreground lg:hidden"
              aria-expanded={open}
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((v) => !v)}
            >
              <svg className="size-5" viewBox="0 0 24 24" fill="none" aria-hidden>
                <path d={open ? "M6 6l12 12M18 6L6 18" : "M4 7h16M4 12h16M4 17h16"} stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {open ? (
          <>
            <motion.button type="button" aria-label="Close menu" className="fixed inset-0 z-[60] bg-black/55 lg:hidden" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setOpen(false)} />
            <motion.aside
              className="fixed inset-y-0 right-0 z-[70] flex w-[82%] max-w-sm flex-col border-l border-white/10 bg-[#070d1a]/95 lg:hidden"
              initial={reduce ? { x: 0 } : { x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 320, damping: 32 }}
            >
              <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
                <p className="text-sm font-semibold text-foreground">Menu</p>
                <button type="button" className="text-sm text-muted" onClick={() => setOpen(false)}>Close</button>
              </div>
              <nav className="flex flex-1 flex-col gap-1 overflow-y-auto px-4 py-5">
                {siteConfig.nav.map((item) => (
                  <div key={item.href}>
                    {item.href === "/services" && (
                      <div className="mb-1">
                        <button
                          type="button"
                          aria-expanded={mobileServicesOpen}
                          onClick={() => setMobileServicesOpen((value) => !value)}
                          className={cn(
                            "flex w-full items-center justify-between rounded-xl px-3.5 py-3.5 text-sm font-medium",
                            isActive(pathname, item.href) ? "bg-accent/15 text-accent" : "text-muted",
                          )}
                        >
                          <span className="flex items-center gap-3">
                            <span className="flex size-9 items-center justify-center rounded-lg border border-white/10">
                              <svg className="size-4" viewBox="0 0 24 24" fill="none" aria-hidden>
                                {navIcons[item.href]}
                              </svg>
                            </span>
                            {item.label}
                          </span>
                          <span>{mobileServicesOpen ? "−" : "+"}</span>
                        </button>
                        {mobileServicesOpen && (
                          <div className="pb-2">
                            {featuredServices.map((service) => (
                              <Link
                                key={service.slug}
                                href={`/services/${service.slug}`}
                                className="flex items-center gap-2 rounded-xl px-6 py-2.5 text-sm text-foreground"
                                onClick={() => setOpen(false)}
                              >
                                <span aria-hidden>{service.icon}</span>
                                {service.title}
                              </Link>
                            ))}
                            <Link
                              href="/services"
                              className="block rounded-xl px-6 py-2.5 text-sm font-semibold text-accent"
                              onClick={() => setOpen(false)}
                            >
                              View all services
                            </Link>
                          </div>
                        )}
                      </div>
                    )}
                    {item.href === "/contact" && (
                      <div className="mb-1">
                        <button type="button" className="flex w-full items-center justify-between rounded-xl px-3.5 py-3.5 text-sm font-medium text-muted" onClick={() => setMobileAreasOpen((v) => !v)}>
                          Service Areas
                          <span>{mobileAreasOpen ? "−" : "+"}</span>
                        </button>
                        {mobileAreasOpen &&
                          serviceAreas.map((area) => (
                            <Link key={area.href} href={area.href} className="block rounded-xl px-6 py-2.5 text-sm text-foreground" onClick={() => setOpen(false)}>
                              {area.label}
                            </Link>
                          ))}
                      </div>
                    )}
                    {item.href !== "/services" && (
                      <Link
                        href={item.href}
                        className={cn(
                          "flex items-center gap-3 rounded-xl px-3.5 py-3.5 text-sm font-medium",
                          isActive(pathname, item.href) ? "bg-accent/15 text-accent" : "text-muted",
                        )}
                        onClick={() => setOpen(false)}
                      >
                        <span className="flex size-9 items-center justify-center rounded-lg border border-white/10">
                          <svg className="size-4" viewBox="0 0 24 24" fill="none" aria-hidden>
                            {navIcons[item.href]}
                          </svg>
                        </span>
                        {item.label}
                      </Link>
                    )}
                  </div>
                ))}
              </nav>
              <div className="border-t border-white/10 p-4">
                <Link href="/contact" className="btn-gradient inline-flex w-full items-center justify-center rounded-full px-5 py-3.5 text-sm" onClick={() => setOpen(false)}>
                  Get a Free Quote
                </Link>
              </div>
            </motion.aside>
          </>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
