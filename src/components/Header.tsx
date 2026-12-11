import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

interface HeaderProps {
  activeSection: string;
}

const NAV_ITEMS = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "work", label: "Work" },
  { id: "journey", label: "Journey" },
  { id: "resume", label: "Resume" },
];

export default function Header({ activeSection }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <header className="sticky top-0 z-40 border-b border-[#E5E5E5] dark:border-[#2A2A2A] bg-white/95 dark:bg-[#101010]/95 backdrop-blur-sm no-print">
      <div className="max-w-[1200px] mx-auto px-6 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#top"
          className="font-display text-sm font-semibold tracking-[0.08em] uppercase text-[#111111] dark:text-[#F4F4F2] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3157D5]"
        >
          MAYURI MUNDKAR
        </a>

        {/* Zone 2: Concise single-line navigation links */}
        <nav aria-label="Primary Navigation" className="hidden md:flex items-center gap-7">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 py-1 border-b ${
                  isActive
                    ? "text-[#111111] dark:text-[#F4F4F2] border-[#3157D5] dark:border-[#5C7EF2]"
                    : "text-[#666666] dark:text-[#A1A19E] border-transparent hover:text-[#111111] dark:hover:text-[#F4F4F2]"
                } focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3157D5]`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: 1 Primary Action + Mobile Menu Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#contact"
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-xs font-medium tracking-wide bg-[#111111] text-white dark:bg-[#F4F4F2] dark:text-[#101010] hover:bg-[#3157D5] dark:hover:bg-[#5C7EF2] dark:hover:text-white transition-colors duration-150 rounded-sm whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3157D5]"
          >
            Contact
          </a>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 border border-[#E5E5E5] dark:border-[#2A2A2A] rounded-sm text-[#111111] dark:text-[#F4F4F2] focus-visible:outline-2 focus-visible:outline-[#3157D5]"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <nav
          aria-label="Mobile Navigation"
          className="md:hidden border-t border-[#E5E5E5] dark:border-[#2A2A2A] bg-white dark:bg-[#101010] px-6 py-4"
        >
          <div className="flex flex-col divide-y divide-[#E5E5E5] dark:divide-[#2A2A2A]">
            {[...NAV_ITEMS, { id: "contact", label: "Contact" }].map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => setMobileOpen(false)}
                className="py-3 text-base font-medium text-[#111111] dark:text-[#F4F4F2] hover:text-[#3157D5] dark:hover:text-[#5C7EF2] transition-colors"
              >
                {item.label}
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
