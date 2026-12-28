import { Trophy, Smartphone, Bell, CreditCard, Leaf, BarChart3 } from "lucide-react";

const features = [
  { icon: Trophy, title: "Speed Queen Washers & Dryers", desc: "The gold standard in commercial laundry equipment. Built to last, built to perform." },
  { icon: Smartphone, title: "Machine Availability App", desc: "Planned for opening: check open machines before you leave home." },
  { icon: Bell, title: "Cycle Notifications", desc: "Planned for opening: a text when your load is done." },
  { icon: CreditCard, title: "100% Touchless Pay", desc: "Tap your card, phone, or watch. No coins, ever." },
  { icon: Leaf, title: "Eco-Friendly Default", desc: "ENERGY STAR machines + plant-based detergents included." },
  { icon: BarChart3, title: "IoT-Connected", desc: "Real-time machine monitoring so we maintain quality constantly." },
];

const MachinesTech = () => (
  <section className="bg-background">
    <div className="container mx-auto px-4 lg:px-8 py-20">
      <div className="text-center max-w-2xl mx-auto mb-14">
        <span className="text-xs font-bold tracking-widest uppercase text-teal">Built Different</span>
        <h2 className="mt-3 text-3xl md:text-4xl font-heading font-bold text-primary">
          Speed Queen Clean. Next-Level Convenient.
        </h2>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {features.map((f) => (
          <div
            key={f.title}
            className="bg-card rounded-2xl p-6 shadow-warm hover:shadow-warm-lg transition-shadow"
          >
            <div className="w-12 h-12 rounded-xl bg-teal/10 flex items-center justify-center mb-4">
              <f.icon className="w-6 h-6 text-teal" strokeWidth={1.5} />
            </div>
            <h3 className="font-body font-bold text-primary text-lg">{f.title}</h3>
            <p className="text-muted-foreground text-sm mt-2 leading-relaxed">{f.desc}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default MachinesTech;
