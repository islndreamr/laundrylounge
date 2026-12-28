import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  { q: "Do I need coins or cash?", a: "Nope. We're 100% touchless pay. Tap your card, phone, or watch. Apple Pay, Google Pay, Visa, Mastercard: all accepted. No coins, no cash, no change machine." },
  { q: "Will I be able to check if machines are open before I come in?", a: "That's the plan. We're still building, so there's no live machine checker yet. Join the waitlist and we'll tell you when the doors open." },
  { q: "How does Wash & Fold drop-off work?", a: "Bring your laundry in, hand it off at the counter, and we'll wash, dry, and fold it for you. Most orders are ready same day or next morning. We'll text you when it's done." },
  
  { q: "What detergent do you use?", a: "We use plant-based, hypoallergenic detergent pods, included free with every wash. They're tough on stains, gentle on skin, and come in paper packaging." },
  { q: "Is there parking / is it family-friendly?", a: "Plenty of free parking right out front. And yes, we have a dedicated kids zone with activity tables and seating so the whole family can come." },
];

const FAQSection = () => (
  <section id="faq" className="bg-warm-white">
    <div className="container mx-auto px-4 lg:px-8 py-20 max-w-3xl">
      <div className="text-center mb-14">
        <span className="text-xs font-bold tracking-widest uppercase text-teal">FAQ</span>
        <h2 className="mt-3 text-3xl md:text-4xl font-heading font-bold text-primary">
          Questions? We've Got Answers.
        </h2>
      </div>

      <Accordion type="single" collapsible className="space-y-3">
        {faqs.map((faq, i) => (
          <AccordionItem
            key={i}
            value={`faq-${i}`}
            className="bg-card rounded-2xl px-6 shadow-warm border-none"
          >
            <AccordionTrigger className="text-left font-body font-bold text-primary hover:no-underline py-5">
              {faq.q}
            </AccordionTrigger>
            <AccordionContent className="text-muted-foreground leading-relaxed pb-5">
              {faq.a}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  </section>
);

export default FAQSection;
