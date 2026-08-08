import { Droplets, Zap, Leaf, Lightbulb } from "lucide-react";

const stats = [
  { icon: Droplets, label: "40% Less Water", desc: "than a standard home washer" },
  { icon: Zap, label: "ENERGY STAR Certified", desc: "on every machine" },
  { icon: Leaf, label: "Plant-Based Detergents", desc: "hypoallergenic, included by default" },
  { icon: Lightbulb, label: "LED Throughout", desc: "lower emissions, better light" },
];

const EcoCommitment = () => (
  <section className="bg-teal-light linen-texture">
    <div className="container mx-auto px-4 lg:px-8 py-20">
      <div className="text-center max-w-2xl mx-auto mb-14">
        <span className="text-xs font-bold tracking-widest uppercase text-teal">Our Promise</span>
        <h2 className="mt-3 text-3xl md:text-4xl font-heading font-bold text-primary">
          Clean Clothes. Cleaner Conscience.
        </h2>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
        {stats.map((s) => (
          <div key={s.label} className="text-center">
            <div className="w-14 h-14 rounded-2xl bg-teal/10 flex items-center justify-center mx-auto mb-4">
              <s.icon className="w-7 h-7 text-teal" strokeWidth={1.5} />
            </div>
            <h3 className="font-body font-bold text-primary">{s.label}</h3>
            <p className="text-muted-foreground text-sm mt-1">{s.desc}</p>
          </div>
        ))}
      </div>

      <p className="text-center max-w-2xl mx-auto text-muted-foreground leading-relaxed">
        Nobody in Meridian owns sustainability in the laundromat space. We do. From our machines to our detergent pods (paper packaging only) to our local eco partnerships — this isn't marketing. It's how we operate.
      </p>
    </div>
  </section>
);

export default EcoCommitment;
