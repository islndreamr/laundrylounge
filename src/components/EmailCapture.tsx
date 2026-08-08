import { useState } from "react";

const EmailCapture = () => {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) setSubmitted(true);
  };

  return (
    <section id="contact" className="relative bg-teal overflow-hidden">
      <div className="relative container mx-auto px-4 lg:px-8 py-20 text-center">
        <h2 className="text-3xl md:text-4xl font-heading font-bold text-secondary-foreground">
          Be First In the Door.
        </h2>
        <p className="mt-4 text-secondary-foreground/80 max-w-lg mx-auto">
          Join the list for early access, launch day discounts, and founding member rewards.
        </p>

        {submitted ? (
          <div className="mt-8 bg-secondary-foreground/10 rounded-2xl p-6 max-w-md mx-auto">
            <p className="text-secondary-foreground font-medium">You're on the list! We'll be in touch soon.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-8 flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <input
              type="email"
              required
              placeholder="your@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="flex-1 px-5 py-3 rounded-full bg-secondary-foreground/10 text-secondary-foreground placeholder:text-secondary-foreground/50 border-none outline-none focus:ring-2 focus:ring-secondary-foreground/30"
            />
            <button
              type="submit"
              className="px-8 py-3 rounded-full bg-primary text-primary-foreground font-medium hover:opacity-90 transition-opacity"
            >
              Get Early Access
            </button>
          </form>
        )}

        <p className="mt-4 text-xs text-secondary-foreground/60">
          No spam. Just real updates from your new favorite spot in Meridian.
        </p>
      </div>
    </section>
  );
};

export default EmailCapture;
