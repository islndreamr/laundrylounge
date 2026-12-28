const MAP_EMBED_URL =
  "https://maps.google.com/maps?q=2263+E+Fairview+Ave,+Meridian,+ID+83642&t=&z=15&ie=UTF8&iwloc=&output=embed";
const DIRECTIONS_URL =
  "https://www.google.com/maps/search/?api=1&query=2263+E+Fairview+Ave,+Meridian,+ID+83642";

const LocationSection = () => (
  <section id="location" className="bg-background">
    <div className="container mx-auto px-4 lg:px-8 py-20 pb-28 lg:pb-20">
      <div className="grid items-stretch gap-8 lg:grid-cols-2">
        <div className="overflow-hidden rounded-2xl bg-card shadow-warm-lg">
          <iframe
            title="Map showing The Laundry Lounge at 2263 E Fairview Ave, Meridian, ID 83642"
            src={MAP_EMBED_URL}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="aspect-[4/3] h-full min-h-[16rem] w-full border-0 lg:aspect-auto lg:min-h-[22rem]"
          />
        </div>

        <div className="flex flex-col justify-center rounded-2xl bg-card p-6 shadow-warm md:p-8">
          <span className="text-xs font-bold tracking-widest uppercase text-teal">
            FIND US IN MERIDIAN
          </span>
          <h2 className="mt-3 text-3xl md:text-4xl font-heading font-bold text-primary">
            Right on Fairview Ave.
          </h2>
          <p className="mt-4 text-lg font-medium text-primary">
            2263 E Fairview Ave, Meridian, ID 83642
          </p>
          <p className="mt-4 text-muted-foreground leading-relaxed">
            Building now. Opening day is still ahead. Join the waitlist and we'll let you know when the doors open.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href={DIRECTIONS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center justify-center px-8 py-3 rounded-full bg-teal text-secondary-foreground font-medium hover:opacity-90 transition-opacity focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              Get Directions
            </a>
            <a
              href="#contact"
              className="inline-flex min-h-11 items-center justify-center px-8 py-3 rounded-full border-2 border-primary text-primary font-medium hover:bg-primary hover:text-primary-foreground transition-colors focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              Join the Waitlist
            </a>
          </div>
        </div>
      </div>
    </div>
  </section>
);

export default LocationSection;
