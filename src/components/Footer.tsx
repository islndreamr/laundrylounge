import { Instagram, Facebook } from "lucide-react";
import logo from "@/assets/laundry-lounge-logo.png";

const Footer = () => (
  <footer className="relative bg-primary text-primary-foreground overflow-hidden">
    <div className="relative container mx-auto px-4 lg:px-8 py-12">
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
          <p className="mt-3 text-sm text-primary-foreground/60">
            Meridian's first premium laundry lounge.
          </p>
        </div>

        {/* Nav links */}
        <div className="flex flex-wrap gap-x-6 gap-y-2 md:justify-center">
          {["Services", "Rewards", "About", "Contact", "Privacy"].map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              className="text-sm text-primary-foreground/60 hover:text-primary-foreground transition-colors"
            >
              {link}
            </a>
          ))}
        </div>

        {/* Social + info */}
        <div className="md:text-right">
          <div className="flex gap-4 md:justify-end mb-3">
            <a href="#" aria-label="Instagram" className="text-primary-foreground/60 hover:text-primary-foreground">
              <Instagram size={20} />
            </a>
            <a href="#" aria-label="Facebook" className="text-primary-foreground/60 hover:text-primary-foreground">
              <Facebook size={20} />
            </a>
          </div>
          <p className="text-sm text-primary-foreground/60">Meridian, Idaho</p>
          <p className="text-sm text-primary-foreground/60">Opening 2025</p>
        </div>
      </div>

      <div className="mt-10 pt-6 border-t border-primary-foreground/10 text-center text-xs text-primary-foreground/40">
        © 2025 The Laundry Lounge | Meridian, Idaho
      </div>
    </div>
  </footer>
);

export default Footer;
