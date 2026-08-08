import { Sofa, Coffee, Wifi, Baby } from "lucide-react";

const items = [
  { icon: Sofa, label: "Real Lounge Seating", desc: "Sofas and lounge chairs, not folding plastic" },
  { icon: Coffee, label: "Coffee Bar", desc: "Local Meridian coffee partnership, not a vending machine" },
  { icon: Wifi, label: "Fast Wi-Fi + Charging", desc: "USB-C at every seat. Work, stream, or just breathe." },
  { icon: Baby, label: "Kids Zone", desc: "Activity tables so parents can actually relax" },
];

const WhyLounge = () => (
  <section className="bg-light-gray linen-texture">
    <div className="container mx-auto px-4 lg:px-8 py-20">
      <div className="grid lg:grid-cols-2 gap-12 items-center">
        <div>
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-primary leading-snug">
            "Most laundromats make you feel like you're waiting at the DMV."
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">We built something different.</p>
        </div>

        <div className="grid gap-6">
          {items.map((item) => (
            <div key={item.label} className="flex gap-4 items-start">
              <div className="w-10 h-10 rounded-xl bg-teal/10 flex items-center justify-center flex-shrink-0">
                <item.icon className="w-5 h-5 text-teal" strokeWidth={1.5} />
              </div>
              <div>
                <h3 className="font-body font-bold text-primary">{item.label}</h3>
                <p className="text-muted-foreground text-sm mt-0.5">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  </section>
);

export default WhyLounge;
