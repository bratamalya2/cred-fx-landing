"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ChevronDown, Minus, Plus } from "lucide-react";
import { useTheme } from "@/context/ThemeContext";
import { cn } from "@/lib/utils";
import { brandConfig } from "@/lib/brand.config";

const footerLinks = [
  {
    title: "Trading",
    links: [
      { name: "Account Types", href: "/pages/account-types" },
      { name: "Platforms", href: "/pages/platforms" },
      { name: "Deposits and Withdrawals", href: "/pages/withdrawal-deposits" },
    ],
  },
  {
    title: "Markets",
    links: [
      { name: "Forex", href: "/pages/forex" },
      { name: "Stocks", href: "/pages/stocks" },
      { name: "Indices", href: "/pages/indices" },
      { name: "Commodities", href: "/pages/commodities" },
      { name: "Crypto", href: "/pages/crypto" },
    ],
  },
  {
    title: "Resources",
    links: [
      { name: "Economic Calendar", href: "/pages/economic-calendar" },
      { name: "Trading Calculator", href: "/pages/trading-calculator" },
      { name: "Currency Converter", href: "/pages/currency-converter" },
    ],
  },
  {
    title: "Help Centre",
    links: [
      { name: "Introducing Broker", href: "/pages/introducing-broker" },
      { name: "Contact Us", href: "/pages/contact-us" },
      { name: "FAQ", href: "/pages/faq" },
    ],
  },
  {
    title: "Legal",
    links: [
      { name: "Privacy Policy", href: "/pages/privacy-policy" },
      { name: "Website Disclaimer", href: "/pages/website-disclaimer" },
      { name: "Terms & Conditions", href: "/pages/terms-and-conditions" },
      { name: "Risk Disclosure Statement", href: "/pages/risk-disclosure-statement" },
      { name: "KYC & AML Policy", href: "/pages/kyc-aml-policy" },
      { name: "Risk Warning", href: "/pages/risk-warning" },
    ],
  },
];

export function Footer() {
  const { colors, theme } = useTheme();
  const [openSections, setOpenSections] = useState<string[]>([]);

  const borderColor = theme === "light" ? "rgba(0,0,0,0.1)" : "rgba(255,255,255,0.1)";

  const toggleSection = (title: string) => {
    setOpenSections((current) =>
      current.includes(title)
        ? current.filter((sectionTitle) => sectionTitle !== title)
        : [...current, title]
    );
  };

  return (
    <footer
      className="pt-20 pb-10 transition-colors duration-300 border-t"
      style={{
        backgroundColor: theme === "light" ? "#fbbf24" : "#5e5d5c",
        color: theme === "light" ? brandConfig.colors.text.light : brandConfig.colors.text.dark,
        borderColor: borderColor
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <nav
          aria-label="Footer navigation"
          className="md:hidden space-y-3"
        >
          {footerLinks.map((section) => {
            const isOpen = openSections.includes(section.title);
            const panelId = `footer-${section.title.toLowerCase().replace(/\s+/g, "-")}`;

            return (
              <div
                key={section.title}
                className={cn(
                  "overflow-hidden rounded-lg border transition-colors",
                  isOpen ? "bg-black/5" : "bg-black/[0.02]"
                )}
                style={{ borderColor }}
              >
                <button
                  type="button"
                  onClick={() => toggleSection(section.title)}
                  className="flex w-full items-center justify-between gap-4 px-4 py-4 text-left"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                >
                  <span>
                    <span className={cn("block text-sm font-bold uppercase tracking-wider")}>
                      {section.title}
                    </span>
                    <span className={cn("mt-1 block text-xs opacity-60")}>
                      {section.links.length} links
                    </span>
                  </span>
                  <span className={cn("flex h-9 w-9 shrink-0 items-center justify-center rounded-full border", theme === "light" ? "border-black/15 bg-black/5" : "border-white/15 bg-white/5")}>
                    {isOpen ? <Minus size={16} /> : <Plus size={16} />}
                  </span>
                </button>

                <div
                  id={panelId}
                  className={cn(
                    "grid border-t transition-[grid-template-rows] duration-300 ease-out",
                    isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                  )}
                  style={{ borderColor }}
                >
                  <div className="overflow-hidden">
                    <ul className="grid grid-cols-1 gap-2 px-4 pb-4 min-[420px]:grid-cols-2 pt-5">
                      {section.links.map((link) => (
                        <li key={link.name}>
                          <Link
                            href={link.href}
                            className={cn(
                              "group flex min-h-11 items-center justify-between gap-3 rounded-md border px-3 py-2.5 text-sm font-medium transition-colors",
                              theme === "light"
                                ? "border-black/10 bg-black/[0.03] active:border-brand-primary md:hover:border-brand-primary md:hover:bg-brand-primary md:hover:text-white"
                                : "border-white/10 bg-white/[0.03] active:border-brand-primary md:hover:border-brand-primary md:hover:bg-brand-primary md:hover:text-[#FFAE00]"
                            )}
                          >
                            <span>{link.name}</span>
                            <ChevronDown
                              size={14}
                              className="-rotate-90 opacity-40 transition-colors group-hover:opacity-60"
                            />
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            );
          })}
        </nav>

        <nav
          aria-label="Footer navigation"
          className="hidden md:grid md:grid-cols-3 lg:grid-cols-5 gap-10 pt-5"
        >
          {footerLinks.map((section) => (
            <div key={section.title}>
              <p className={cn("text-sm font-bold uppercase tracking-wider mb-6 opacity-80")}>
                {section.title}
              </p>
              <ul className="space-y-4">
                {section.links.map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className={cn("text-sm transition-colors", theme === "light" ? "opacity-70 hover:text-brand-primary hover:opacity-100" : "text-white/60 hover:text-[#FFAE00]")}
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>

        <div className="mt-20 pt-10 border-t opacity-100 text-xs leading-relaxed text-center" style={{ borderColor }}>
          <div className="flex flex-col items-center gap-6">
            <img
              src={theme === "light" ? brandConfig.assets.logoLight : brandConfig.assets.logoDark}
              alt={`${brandConfig.brandName} Logo`}
              className="h-12 w-auto opacity-100"
            />
            <p className={cn("max-w-4xl", theme === "light" ? "opacity-60" : "text-[#ffa921]")}>
              {brandConfig.riskWarning}
            </p>
            <p className={theme === "light" ? "opacity-40" : ""}>
              &copy; {new Date().getFullYear()} {brandConfig.legalName}. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
