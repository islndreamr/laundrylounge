import { Search, Droplets, Coffee, CheckCircle } from "lucide-react";

const steps = [
  { icon: Search, num: "01", title: "Check Availability", desc: "Once we open, the plan is to let you see open machines before you leave home." },
  { icon: Droplets, num: "02", title: "Drop In & Load Up", desc: "Tap to pay, load your machine, and go find a seat." },
  { icon: Coffee, num: "03", title: "Lounge", desc: "Coffee, Wi-Fi, work, relax, or wrangle kids. You've got 45 minutes." },
  { icon: CheckCircle, num: "04", title: "Pick Up & Go", desc: "When we open, grab your notification, fold at our station, and head home fresh." },
];

const HowItWorks = () => (
  <section id="how-it-works" className="bg-background">
    <div className="container mx-auto px-4 lg:px-8 py-20">
      <div className="text-center max-w-2xl mx-auto mb-14">
        <h2 className="text-3xl md:text-4xl font-heading font-bold text-primary">
          Your Visit, Start to Finish
        </h2>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 relative">
        {/* Connecting line (desktop) */}
        <div className="hidden lg:block absolute top-10 left-[12.5%] right-[12.5%] h-px bg-border" />

        {steps.map((s) => (
          <div key={s.num} className="text-center relative">
            <div className="w-20 h-20 rounded-full bg-teal/10 flex items-center justify-center mx-auto mb-4 relative z-10">
              <s.icon className="w-8 h-8 text-teal" strokeWidth={1.5} />
            </div>
            <span className="text-xs font-bold text-teal">{s.num}</span>
            <h3 className="font-body font-bold text-primary text-lg mt-1">{s.title}</h3>
            <p className="text-muted-foreground text-sm mt-2 leading-relaxed">{s.desc}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default HowItWorks;
