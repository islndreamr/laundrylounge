import { Instagram, Facebook } from "lucide-react";
import logo from "@/assets/laundry-lounge-logo.png";

const footerLinks = [
  { label: "Services", href: "/#services" },
  { label: "Rewards", href: "/#rewards" },
  { label: "About", href: "/#about" },
  { label: "Gallery", href: "/gallery" },
  { label: "Contact", href: "/#contact" },
  { label: "Privacy", href: "/privacy" },
  { label: "Terms", href: "/terms" },
];

const Footer = () => (
  <footer className="relative bg-primary text-primary-foreground overflow-hidden">
    <div className="relative container mx-auto px-4 lg:px-8 py-12 pb-24 lg:pb-12">
      <div className="grid md:grid-cols-3 gap-8 items-start">
        {/* Brand */}
        <div>
          <img
            src={logo}
            alt="The Laundry Lounge logo"
            className="h-16 md:h-20 w-auto brightness-0 invert"
            width={320}
            height={128}
          />
          <p className="mt-3 text-sm text-primary-foreground/85">
            Meridian's first premium laundry lounge.
          </p>
        </div>

        {/* Nav links */}
        <div className="flex flex-wrap gap-x-5 gap-y-0 md:flex-nowrap md:justify-center">
          {footerLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="inline-flex min-h-11 min-w-11 items-center justify-center text-sm text-primary-foreground/85 hover:text-primary-foreground transition-colors focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-primary-foreground"
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Social + info */}
        <div className="md:text-right">
          <div className="flex md:justify-end mb-3 -ml-3 md:ml-0 md:-mr-3">
            <a
              href="https://www.instagram.com/laundryloungemeridian/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="The Laundry Lounge on Instagram"
              className="inline-flex h-11 w-11 items-center justify-center text-primary-foreground/85 hover:text-primary-foreground focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-primary-foreground"
            >
              <Instagram size={20} />
            </a>
            <a
              href="https://www.facebook.com/profile.php?id=61593857374204"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="The Laundry Lounge on Facebook"
              className="inline-flex h-11 w-11 items-center justify-center text-primary-foreground/85 hover:text-primary-foreground focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-primary-foreground"
            >
              <Facebook size={20} />
            </a>
          </div>
          <p className="text-sm text-primary-foreground/85">2263 E Fairview Ave, Meridian, ID 83642</p>
        </div>
      </div>

      <div className="mt-10 pt-6 border-t border-primary-foreground/20 text-center text-xs text-primary-foreground/85">
        © 2026 The Laundry Lounge | Meridian, Idaho
      </div>
    </div>
  </footer>
);

export default Footer;
