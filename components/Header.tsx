"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useTheme } from "@/context/ThemeContext";
import { Moon, Sun, ChevronDown, Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { brandConfig } from "@/lib/brand.config";

const menuItems = [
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
    title: "Company",
    links: [
      { name: "Introducing Broker (IB)", href: "/pages/introducing-broker" },
      { name: "Contact Us", href: "/pages/contact-us" },
      { name: "FAQs", href: "/pages/faq" },
    ],
  },
];

export function Header() {
  const { theme, toggleTheme } = useTheme();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openMobileSections, setOpenMobileSections] = useState<string[]>([]);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  const toggleMobileSection = (title: string) => {
    setOpenMobileSections((current) =>
      current.includes(title)
        ? current.filter((sectionTitle) => sectionTitle !== title)
        : [...current, title]
    );
  };

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300 backdrop-blur-lg border-b shadow-sm"
      style={{
        backgroundColor: theme === "light" ? "rgba(251, 191, 36, 0.8)" : "rgba(194, 194, 194, 0.7)",
        borderColor: theme === "light" ? "rgba(0, 0, 0, 0.05)" : "rgba(255, 255, 255, 0.05)",
        color: theme === "light" ? brandConfig.colors.text.light : brandConfig.colors.text.dark
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center">
            <Link href="/">
              <img
                src={brandConfig.assets.logoDark}
                alt={`${brandConfig.brandName} Logo`}
                className="h-10 w-auto cursor-pointer hover:opacity-80 transition-opacity"
              />
            </Link>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-8">
            {menuItems.map((item) => (
              <div
                key={item.title}
                className="relative group"
                onMouseEnter={() => setActiveDropdown(item.title)}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                <button
                  type="button"
                  className="cursor-pointer flex items-center space-x-1 py-2 text-sm font-medium hover:text-brand-primary transition-colors"
                  aria-expanded={activeDropdown === item.title}
                  aria-haspopup="true"
                >
                  <span>{item.title}</span>
                  <ChevronDown size={14} className={cn("transition-transform duration-200", activeDropdown === item.title && "rotate-180")} />
                </button>

                {/* Dropdown Menu */}
                <div className={cn(
                  "absolute top-full left-1/2 -translate-x-1/2 w-56 pt-2 transition-all duration-200 transform origin-top",
                  activeDropdown === item.title ? "opacity-100 scale-100 visible" : "opacity-0 scale-95 invisible"
                )}>
                  <div
                    className="rounded-xl shadow-2xl border p-2 overflow-hidden backdrop-blur-xl"
                    style={{
                      backgroundColor: theme === "light" ? "rgba(255, 255, 255, 0.9)" : "rgba(10, 10, 10, 0.95)",
                      borderColor: theme === "light" ? "rgba(0, 0, 0, 0.1)" : "rgba(255, 255, 255, 0.1)",
                      color: theme === "light" ? brandConfig.colors.text.light : brandConfig.colors.text.dark
                    }}
                  >
                    {item.links.map((link) => (
                      <Link
                        key={link.name}
                        href={link.href}
                        className="block px-4 py-2.5 text-sm rounded-lg hover:bg-brand-primary hover:text-white transition-all"
                      >
                        {link.name}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </nav>

          {/* Right Actions */}
          <div className="hidden md:flex items-center space-x-4">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={theme === "light" ? "Switch to dark mode" : "Switch to light mode"}
              className={cn(
                "cursor-pointer p-2 rounded-full transition-all duration-300",
                theme === "light" ? "hover:bg-zinc-200/50 text-brand-primary border border-brand-primary/30" : "hover:bg-zinc-800 text-zinc-100"
              )}
            >
              {theme === "light" ? <Moon size={20} /> : <Sun size={20} />}
            </button>
            <a href={brandConfig.links.login} className="text-sm font-medium hover:text-brand-primary transition-colors">Login</a>
            <a
              href={brandConfig.links.register}
              className="px-5 py-2.5 rounded-full bg-brand-primary text-white text-sm font-bold shadow-lg shadow-brand-primary/20 hover:opacity-90 hover:scale-105 active:scale-95 transition-all"
            >
              Register
            </a>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center space-x-2">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={theme === "light" ? "Switch to dark mode" : "Switch to light mode"}
              className={cn(
                "p-2 rounded-full transition-all duration-300",
                theme === "light" ? "hover:bg-zinc-200/50 text-brand-primary border border-brand-primary/30" : "hover:bg-zinc-800 text-zinc-100"
              )}
            >
              {theme === "light" ? <Moon size={20} /> : <Sun size={20} />}
            </button>
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-controls="mobile-navigation"
              aria-expanded={mobileMenuOpen}
              aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
              className={cn(
                "p-2 rounded-lg transition-all duration-300",
                theme === "light" ? "hover:bg-zinc-200/50 text-brand-primary" : "hover:bg-zinc-800 text-white"
              )}
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        id="mobile-navigation"
        className={cn(
          "md:hidden absolute top-full left-0 w-full transition-all duration-300 overflow-hidden backdrop-blur-xl",
          mobileMenuOpen ? "max-h-[calc(100vh-5rem)] overflow-y-auto border-b shadow-xl" : "max-h-0 border-none"
        )}
        style={{
          backgroundColor: theme === "light" ? "rgba(255, 255, 255, 0.95)" : "rgba(10, 10, 10, 0.95)",
          borderColor: theme === "light" ? "rgba(0, 0, 0, 0.1)" : "rgba(255, 255, 255, 0.1)",
          color: theme === "light" ? brandConfig.colors.text.light : brandConfig.colors.text.dark
        }}
      >
        <div className="px-4 pt-2 pb-6 space-y-2">
          {menuItems.map((item) => {
            const isOpen = openMobileSections.includes(item.title);
            const panelId = `mobile-nav-${item.title.toLowerCase().replace(/\s+/g, "-")}`;

            return (
              <div key={item.title} className="overflow-hidden rounded-lg border border-white/10 bg-white/[0.03]">
                <button
                  type="button"
                  onClick={() => toggleMobileSection(item.title)}
                  className="flex w-full items-center justify-between gap-4 px-3 py-3 text-left text-xs font-bold uppercase tracking-widest text-zinc-300"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                >
                  <span>{item.title}</span>
                  <ChevronDown
                    size={16}
                    className={cn("shrink-0 transition-transform duration-200", isOpen && "rotate-180")}
                  />
                </button>
                <div
                  id={panelId}
                  className={cn(
                    "grid transition-[grid-template-rows] duration-300 ease-out",
                    isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                  )}
                >
                  <div className="overflow-hidden">
                    <div className="grid grid-cols-1 gap-1 border-t border-white/10 px-2 py-2">
                      {item.links.map((link) => (
                        <Link
                          key={link.name}
                          href={link.href}
                          onClick={() => setMobileMenuOpen(false)}
                          className="block rounded-md px-3 py-2 text-base font-medium hover:bg-zinc-100 dark:hover:bg-zinc-800"
                        >
                          {link.name}
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
          <div className="pt-4 flex flex-col space-y-3 px-3">
            <a href={brandConfig.links.login} className="flex items-center justify-center py-3 text-base font-medium border rounded-xl">Login</a>
            <a href={brandConfig.links.register} className="flex items-center justify-center py-3 text-base font-bold bg-brand-primary text-white rounded-xl shadow-lg">Register</a>
          </div>
        </div>
      </div>
    </header>
  );
}
