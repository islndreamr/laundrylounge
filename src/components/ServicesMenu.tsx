import { WashingMachine, Package, Truck, Building2 } from "lucide-react";

const services = [
  { icon: WashingMachine, title: "Self-Service", desc: "Wash & dry your way. Speed Queen machines, eco detergent, touchless pay.", price: "Planned: from $3.50 per cycle", comingSoon: false },
  { icon: Package, title: "Wash & Fold Drop-Off", desc: "Leave it with us. Pick it up fresh, folded, and ready.", price: "Planned: $1.75/lb. Average order about $44.", comingSoon: false },
  { icon: Truck, title: "Pickup & Delivery", desc: "We come to you, return it perfect.", price: "Planned: $2.25/lb + delivery. Average order about $79.", comingSoon: true },
  { icon: Building2, title: "Commercial Accounts", desc: "Gyms, salons, Airbnbs, restaurants: let's talk recurring.", price: "Monthly contract pricing", comingSoon: true },
];

const ServicesMenu = () => (
  <section id="services" className="bg-warm-white linen-texture">
    <div className="container mx-auto px-4 lg:px-8 py-20">
      <div className="text-center max-w-2xl mx-auto mb-14">
        <span className="text-xs font-bold tracking-widest uppercase text-teal">Services</span>
        <h2 className="mt-3 text-3xl md:text-4xl font-heading font-bold text-primary">
          What we'll offer
        </h2>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {services.map((s) => (
          <div
            key={s.title}
            className="relative bg-card rounded-2xl overflow-hidden shadow-warm hover:shadow-warm-lg transition-shadow border-t-4 border-teal"
          >
            <div className={`p-6 ${s.comingSoon ? "pb-16 pointer-events-none select-none" : ""}`}>
              <div className="w-12 h-12 rounded-xl bg-teal/10 flex items-center justify-center mb-4">
                <s.icon className="w-6 h-6 text-teal" strokeWidth={1.5} />
              </div>
              <h3 className="font-body font-bold text-primary text-lg">{s.title}</h3>
              <p className="text-muted-foreground text-sm mt-2 leading-relaxed">{s.desc}</p>
              <p className="text-xs font-medium text-amber mt-3">{s.price}</p>
              {!s.comingSoon && (
                <a href="#contact" className="inline-flex min-h-11 items-center text-teal text-sm font-medium mt-2 hover:underline focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-primary">
                  Join the Waitlist
                </a>
              )}
            </div>
            {s.comingSoon && (
              <div className="absolute inset-x-0 bottom-5 flex items-center justify-center">
                <span className="px-5 py-2 rounded-full bg-primary text-primary-foreground text-sm font-bold tracking-wide shadow-warm-lg uppercase">
                  Coming Soon
                </span>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default ServicesMenu;
