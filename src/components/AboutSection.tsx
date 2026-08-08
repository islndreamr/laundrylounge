import { MapPin } from "lucide-react";
import storefrontImage from "@/assets/about-storefront.jpg";
import LoungeChairIcon from "./LoungeChairIcon";

const AboutSection = () => (
  <section id="about" className="relative bg-light-gray linen-texture overflow-hidden">
    <LoungeChairIcon className="pointer-events-none absolute top-8 right-4 w-32 md:w-44 opacity-[0.08]" />
    <div className="relative container mx-auto px-4 lg:px-8 py-20">
      <div className="grid lg:grid-cols-2 gap-12 items-center">
        <img
          src={storefrontImage}
          alt="The Laundry Lounge storefront in Meridian, Idaho"
          loading="lazy"
          className="w-full rounded-2xl shadow-warm-lg object-cover aspect-[4/3]"
          width={896}
          height={672}
        />
        <div>
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-primary">
            Built for Meridian. Built for Real Life.
          </h2>
          <p className="mt-6 text-muted-foreground leading-relaxed">
            Meridian is one of the fastest-growing cities in America — and it deserves better than the laundromat options it's had. The Laundry Lounge was designed from the ground up to fit how modern families, remote workers, and busy professionals actually live. Premium machines. Designed space. Real coffee. Zero coins.
          </p>
          <p className="mt-4 text-muted-foreground leading-relaxed">
            We're not just a laundromat. We're the neighborhood spot you didn't know you needed.
          </p>
          <div className="mt-8 flex items-center gap-2 text-sm text-muted-foreground">
            <MapPin className="w-4 h-4 text-teal" />
            <span>Meridian, Idaho | Opening 2025</span>
          </div>
        </div>
      </div>
    </div>
  </section>
);

export default AboutSection;
