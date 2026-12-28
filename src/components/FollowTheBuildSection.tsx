import { Check } from "lucide-react";
import framingPhoto from "@/assets/build-step3-framing.jpg";
import plumbingPhoto from "@/assets/build-step1-plumbing.jpg";
import slabPhoto from "@/assets/build-step2-slab.jpg";

const doneMilestones = [
  "Underground plumbing",
  "Fresh concrete slab",
  "Framing and rough-in",
];

const nextMilestones = [
  "Epoxy floors",
  "Speed Queen machine install",
  "Opening day",
];

const earlierSteps = [
  {
    step: "Step 1",
    title: "Underground Plumbing",
    image: plumbingPhoto,
    alt: "Underground plumbing pipes set in a trench before the floor went down",
    desc: "Pipes set in the trench before the floor went down.",
  },
  {
    step: "Step 2",
    title: "Fresh Concrete Slab",
    image: slabPhoto,
    alt: "Fresh concrete slab with pipe stubs left up through the floor",
    desc: "The slab poured, with the pipe stubs left up through it.",
  },
];

const comingNext = [
  { num: "4", title: "Epoxy floors", status: "Up next", current: true },
  { num: "5", title: "Speed Queen machine install", status: "Coming later", current: false },
  { num: "6", title: "Opening day", status: "Coming later", current: false },
];

const FollowTheBuildSection = () => (
  <section id="build" className="bg-light-gray linen-texture">
    <div className="container mx-auto px-4 lg:px-8 py-20">
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <span className="text-xs font-bold tracking-widest uppercase text-teal">The Build</span>
          <h2 className="mt-3 text-3xl md:text-4xl font-heading font-bold text-primary">
            Follow the Build
          </h2>
        </div>
        <p className="inline-flex items-center gap-2 self-start rounded-full border border-border bg-card px-4 py-2 text-sm font-medium text-primary shadow-warm md:self-auto">
          <span className="h-2.5 w-2.5 rounded-full bg-amber" aria-hidden="true" />
          Building now on Fairview Ave, Meridian
        </p>
      </div>

      <div className="mt-12 grid items-stretch gap-8 lg:grid-cols-2">
        <img
          src={framingPhoto}
          alt="Framed walls with plumbing roughed in behind the studs at the Fairview Ave build"
          loading="lazy"
          className="h-full w-full rounded-2xl object-cover shadow-warm-lg aspect-[4/3]"
          width={1200}
          height={900}
        />

        <div className="flex flex-col rounded-2xl bg-card p-6 shadow-warm md:p-8">
          <span className="text-xs font-bold tracking-widest uppercase text-teal">
            Latest from Fairview Ave
          </span>
          <h3 className="mt-3 text-2xl md:text-3xl font-heading font-bold text-primary">
            The walls are framed.
          </h3>
          <p className="mt-4 text-muted-foreground leading-relaxed">
            You can see the plumbing roughed in behind the studs. The floor pipes and the slab came first, and this is where the rooms start to show up.
          </p>

          <ul className="mt-6 space-y-3">
            {doneMilestones.map((item) => (
              <li key={item} className="flex items-center gap-3">
                <span className="inline-flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-teal text-secondary-foreground">
                  <Check className="h-3.5 w-3.5" strokeWidth={3} aria-hidden="true" />
                </span>
                <span className="flex-1 text-sm font-medium text-primary">{item}</span>
                <span className="text-xs font-bold tracking-wide uppercase text-teal">Done</span>
              </li>
            ))}
            {nextMilestones.map((item) => (
              <li key={item} className="flex items-center gap-3">
                <span
                  className="inline-flex h-6 w-6 flex-shrink-0 rounded-full border-2 border-amber"
                  aria-hidden="true"
                />
                <span className="flex-1 text-sm font-medium text-primary">{item}</span>
                <span className="text-xs font-bold tracking-wide uppercase text-amber">Next Up</span>
              </li>
            ))}
          </ul>

          <a
            href="https://www.instagram.com/laundryloungemeridian/"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex min-h-11 items-center text-sm font-medium text-teal hover:opacity-90 focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            Follow live updates on @laundryloungemeridian
          </a>
          <a
            href="/gallery"
            className="mt-4 inline-flex min-h-11 items-center justify-center self-start rounded-full border-2 border-primary px-6 py-2.5 text-sm font-medium text-primary hover:bg-primary hover:text-primary-foreground transition-colors focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            See all build photos
          </a>
        </div>
      </div>

      <div className="mt-16">
        <h3 className="text-2xl font-heading font-bold text-primary">Earlier on the build</h3>
        <div className="mt-6 grid gap-6 lg:grid-cols-2">
          {earlierSteps.map((item) => (
            <article
              key={item.title}
              className="overflow-hidden rounded-2xl bg-card shadow-warm lg:grid lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]"
            >
              <img
                src={item.image}
                alt={item.alt}
                loading="lazy"
                className="aspect-[4/3] h-full w-full object-cover lg:aspect-auto lg:min-h-[11rem]"
                width={1200}
                height={900}
              />
              <div className="flex flex-col justify-center p-5 md:p-6">
                <span className="text-xs font-bold tracking-widest uppercase text-teal">{item.step}</span>
                <h4 className="mt-2 text-xl font-heading font-bold text-primary">{item.title}</h4>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
              </div>
            </article>
          ))}
        </div>
      </div>

      <div className="mt-10 rounded-2xl bg-card p-6 shadow-warm md:p-8">
        <h3 className="text-2xl font-heading font-bold text-primary">Coming Next</h3>
        <ol className="relative mt-8 grid gap-6 md:grid-cols-3 md:gap-4">
          <div
            className="pointer-events-none absolute left-[16.5%] right-[16.5%] top-5 hidden h-px bg-border md:block"
            aria-hidden="true"
          />
          {comingNext.map((item) => (
            <li key={item.num} className="relative flex items-start gap-4 md:flex-col md:items-center md:text-center">
              <span
                className={`relative z-10 inline-flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full text-sm font-bold ${
                  item.current
                    ? "bg-amber text-accent-foreground"
                    : "border-2 border-border bg-card text-primary"
                }`}
              >
                {item.num}
              </span>
              <div>
                <p className="font-medium text-primary">{item.title}</p>
                <p
                  className={`mt-1 text-xs font-bold tracking-wide uppercase ${
                    item.current ? "text-amber" : "text-muted-foreground"
                  }`}
                >
                  {item.status}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </div>
  </section>
);

export default FollowTheBuildSection;
