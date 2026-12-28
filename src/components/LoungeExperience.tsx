import amenityWifi from "@/assets/amenity-wifi.jpg";
import amenityCoffee from "@/assets/amenity-coffee.jpg";
import amenityKids from "@/assets/amenity-kids.jpg";

const items = [
  {
    image: amenityWifi,
    alt: "Smiling woman in a sweater working on a laptop with coffee in the lounge",
    title: "Your Office Away From Home",
    desc: "Free high-speed Wi-Fi, USB + USB-C charging at every seat, and a quiet zone designed for focus. Bring your laptop. Stay a while.",
    reverse: false,
  },
  {
    image: amenityCoffee,
    alt: "Coffee bar inside The Laundry Lounge",
    title: "Self-Serve Coffee Bar",
    desc: "Help yourself to fresh coffee from our self-serve bar, featuring beans from a local Meridian roaster. Hot or iced, ready when you are. No waiting, no barista line.",
    reverse: true,
  },
  {
    image: amenityKids,
    alt: "Kids play area inside The Laundry Lounge",
    title: "Bring the Kids. Seriously.",
    desc: "Meridian has one of Idaho's youngest populations for a reason. Our dedicated kids zone has activity tables, seating, and enough to keep little ones busy while you actually get things done.",
    reverse: false,
  },
];

const LoungeExperience = () => (
  <section id="amenities" className="bg-background">
    <div className="container mx-auto px-4 lg:px-8 py-20 space-y-20">
      <div className="text-center max-w-2xl mx-auto">
        <span className="text-xs font-bold tracking-widest uppercase text-teal">The Lounge Experience</span>
        <h2 className="mt-3 text-3xl md:text-4xl font-heading font-bold text-primary">
          More Than Machines
        </h2>
      </div>

      {items.map((item) => (
        <div
          key={item.title}
          className={`grid lg:grid-cols-2 gap-12 items-center ${item.reverse ? "lg:direction-rtl" : ""}`}
        >
          <div className={item.reverse ? "lg:order-2" : ""}>
            <img
              src={item.image}
              alt={item.alt}
              loading="lazy"
              className="w-full rounded-2xl shadow-warm-lg object-cover aspect-[4/3]"
              width={896}
              height={672}
            />
          </div>
          <div className={item.reverse ? "lg:order-1" : ""}>
            <h3 className="text-2xl md:text-3xl font-heading font-bold text-primary">{item.title}</h3>
            <p className="mt-4 text-muted-foreground leading-relaxed">{item.desc}</p>
          </div>
        </div>
      ))}
    </div>
  </section>
);

export default LoungeExperience;
