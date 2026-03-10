/**
 * Section 1: Elite Navbar
 * Fixed navigation with navy background, gold accent, and smooth scroll links.
 */
import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

const navLinks = [
  { label: "Services", href: "#services" },
  { label: "Facilities", href: "#facilities" },
  { label: "Results", href: "#metrics" },
  { label: "Privacy", href: "#privacy" },
  { label: "Testimonials", href: "#testimonials" },
];

export default function EliteNavbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-primary/98 shadow-lg backdrop-blur-sm py-3"
          : "bg-transparent py-5"
      }`}
    >
      <div className="container mx-auto flex items-center justify-between px-6">
        {/* Logo */}
        <a href="#" className="flex items-center gap-3">
          <div className="w-8 h-8 border border-gold rounded-full flex items-center justify-center">
            <span className="text-gold font-display text-sm font-bold">E</span>
          </div>
          <span className="font-display text-lg tracking-widest text-primary-foreground uppercase">
            Élara Health
          </span>
        </a>

        {/* Desktop Links */}
        <div className="hidden lg:flex items-center gap-10">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-primary-foreground/70 hover:text-gold text-xs tracking-[0.2em] uppercase transition-colors duration-300"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#apply"
            className="ml-4 border border-gold text-gold px-6 py-2 text-xs tracking-[0.2em] uppercase hover:bg-gold hover:text-primary transition-all duration-300"
          >
            Apply
          </a>
        </div>

        {/* Mobile Toggle */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="lg:hidden text-primary-foreground"
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="lg:hidden bg-primary border-t border-navy-light">
          <div className="container mx-auto px-6 py-6 flex flex-col gap-4">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="text-primary-foreground/70 hover:text-gold text-sm tracking-[0.15em] uppercase transition-colors"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#apply"
              onClick={() => setMobileOpen(false)}
              className="mt-2 border border-gold text-gold text-center px-6 py-3 text-sm tracking-[0.15em] uppercase hover:bg-gold hover:text-primary transition-all"
            >
              Apply
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
