import { CreditCard, Wifi, Zap } from "lucide-react";
import heroImage from "@/assets/hero-interior.jpg";
import LoungeChairIcon from "./LoungeChairIcon";

const badges = [
  { icon: CreditCard, text: "Touchless Pay: Card, Apple Pay & Google Pay" },
  { icon: Zap, text: "ENERGY STAR® Certified Machines" },
  { icon: Wifi, text: "Free High-Speed Wi-Fi" },
];

const heroPhotoClassName = "w-full rounded-2xl shadow-warm-lg object-cover aspect-[4/3]";
const heroPhotoAlt =
  "The Laundry Lounge bright, airy premium laundromat interior with lounge seating";

const HeroSection = () => (
  <section className="relative linen-texture overflow-hidden">
    <LoungeChairIcon className="pointer-events-none absolute -top-4 -left-8 w-40 md:w-56 opacity-[0.07]" />
    <div className="container mx-auto px-4 lg:px-8 py-16 lg:py-24">
      <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        <div className="max-w-xl">
          <h1 className="text-4xl md:text-5xl lg:text-6xl leading-tight">
            <span className="font-heading font-bold text-primary">Laundry Day,</span>{" "}
            <span className="font-script text-teal font-normal">Reimagined.</span>
          </h1>

          {/* Mobile: photo directly under the headline so the lounge is visible above the fold. */}
          <div className="relative mt-6 lg:hidden">
            <img
              src={heroImage}
              alt={heroPhotoAlt}
              className={heroPhotoClassName}
              width={1344}
              height={896}
            />
          </div>

          <p className="mt-6 text-lg text-muted-foreground leading-relaxed">
            Meridian's first premium laundromat, The Laundry Lounge, where Speed Queen machines, free high-speed Wi-Fi, a coffee bar, comfortable seating, and conditioned soft water turn your laundry run into the best part of your day.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href="#how-it-works"
              className="px-8 py-3 rounded-full bg-teal text-secondary-foreground font-medium hover:opacity-90 transition-opacity focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              Check Machine Availability
            </a>
            <a
              href="#services"
              className="px-8 py-3 rounded-full border-2 border-primary text-primary font-medium hover:bg-primary hover:text-primary-foreground transition-colors focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              See Our Services
            </a>
          </div>

          <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-x-6 sm:gap-y-3">
            {badges.map((badge) => (
              <div
                key={badge.text}
                className="flex items-center gap-2 text-sm text-muted-foreground whitespace-nowrap"
              >
                <badge.icon className="w-4 h-4 text-teal flex-shrink-0" />
                <span>{badge.text}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="relative hidden lg:block">
          <img
            src={heroImage}
            alt={heroPhotoAlt}
            className={heroPhotoClassName}
            width={1344}
            height={896}
          />
        </div>
      </div>
    </div>
  </section>
);

export default HeroSection;
