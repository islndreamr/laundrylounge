import { useState } from "react";
import { Menu, X } from "lucide-react";
import logo from "@/assets/laundry-lounge-logo.png";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/#services" },
  { label: "Amenities", href: "/#amenities" },
  { label: "Rewards", href: "/#rewards" },
  { label: "FAQ", href: "/#faq" },
  { label: "How It Works", href: "/#how-it-works" },
  { label: "About", href: "/#about" },
  { label: "Gallery", href: "/gallery" },
  { label: "Contact", href: "/#contact" },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-background/90 backdrop-blur-md border-b border-border">
      <div className="container mx-auto flex items-center justify-between py-4 px-4 lg:px-8">
        {/* Logo */}
        <a href="/" className="flex items-center focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-primary" aria-label="The Laundry Lounge Home">
          <img
            src={logo}
            alt="The Laundry Lounge logo"
            className="h-12 md:h-14 w-auto"
            width={280}
            height={112}
          />
        </a>

        {/* Desktop nav */}
        <div className="hidden lg:flex items-center gap-5 xl:gap-8">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="inline-flex min-h-11 min-w-11 items-center justify-center text-sm font-medium text-foreground/85 hover:text-teal transition-colors focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* CTA */}
        <a
          href="/#contact"
          className="hidden lg:inline-flex min-h-11 items-center px-6 py-2.5 rounded-full bg-teal text-secondary-foreground font-medium text-sm hover:opacity-90 transition-opacity focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          Join the Waitlist
        </a>

        {/* Mobile hamburger */}
        <button
          onClick={() => setOpen(!open)}
          className="lg:hidden inline-flex h-11 w-11 items-center justify-center text-primary focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-primary"
          aria-label="Toggle menu"
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile drawer */}
      {open && (
        <div className="lg:hidden bg-background border-t border-border animate-fade-in-up">
          <div className="container mx-auto px-4 py-6 flex flex-col gap-1">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setOpen(false)}
                className="flex min-h-11 items-center text-base font-medium text-foreground/90 hover:text-teal py-2 focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                {link.label}
              </a>
            ))}
            <a
              href="/#contact"
              onClick={() => setOpen(false)}
              className="inline-flex min-h-11 items-center justify-center px-6 py-3 rounded-full bg-teal text-secondary-foreground font-medium mt-2 focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              Join the Waitlist
            </a>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
