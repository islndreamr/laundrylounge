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
            The Laundry Lounge is being built in Meridian for families, remote workers, and anyone who wants a nicer place to do laundry. Speed Queen machines, a designed space, real coffee, and no coins.
          </p>
          <p className="mt-4 text-muted-foreground leading-relaxed">
            We're building a neighborhood laundromat on Fairview Ave, with real seating, coffee, and no coins.
          </p>
          <div className="mt-8 flex items-center gap-2 text-sm text-muted-foreground">
            <MapPin className="w-4 h-4 text-teal" />
            <span>2263 E Fairview Ave, Meridian, ID 83642. Building now. Opening day is still ahead.</span>
          </div>
        </div>
      </div>
    </div>
  </section>
);

export default AboutSection;
