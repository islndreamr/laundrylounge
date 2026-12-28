import { Award, RefreshCw, Users } from "lucide-react";

const rewards = [
  { icon: Award, title: "Points Per Dollar", desc: "Earn on every service, every time" },
  { icon: RefreshCw, title: "The Lounge Pass", desc: "Monthly subscription for unlimited self-service washes" },
  { icon: Users, title: "Refer a Friend", desc: "Both of you get 20% off. Meridian's tight-knit community is the best marketing we have." },
];

const LoungeRewards = () => (
  <section id="rewards" className="bg-amber/5 linen-texture">
    <div className="container mx-auto px-4 lg:px-8 py-20">
      <div className="text-center max-w-2xl mx-auto mb-14">
        <h2 className="text-3xl md:text-4xl font-heading font-bold text-primary">
          The <span className="font-script text-amber font-normal">Lounge</span> Rewards
        </h2>
        <p className="mt-4 text-muted-foreground">
          Turn a weekly chore into points, perks, and free cycles.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
        {rewards.map((r) => (
          <div
            key={r.title}
            className="bg-card rounded-2xl p-6 shadow-warm text-center hover:shadow-warm-lg transition-shadow"
          >
            <div className="w-14 h-14 rounded-2xl bg-amber/10 flex items-center justify-center mx-auto mb-4">
              <r.icon className="w-7 h-7 text-amber" strokeWidth={1.5} />
            </div>
            <h3 className="font-body font-bold text-primary text-lg">{r.title}</h3>
            <p className="text-muted-foreground text-sm mt-2">{r.desc}</p>
          </div>
        ))}
      </div>

      <div className="text-center mt-10">
        <a
          href="#contact"
          className="inline-flex px-8 py-3 rounded-full bg-primary text-primary-foreground font-medium hover:opacity-90 transition-opacity focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          Join Rewards, It's Free
        </a>
      </div>
    </div>
  </section>
);

export default LoungeRewards;
