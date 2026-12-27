import { useState } from "react";
import { Link } from "react-router-dom";
import { submitWaitlistEmail } from "@/lib/waitlist";

const EmailCapture = () => {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting) return;

    const trimmedEmail = email.trim();
    if (!trimmedEmail) return;

    setSubmitting(true);
    setError("");

    try {
      const ok = await submitWaitlistEmail(trimmedEmail);
      if (ok) {
        setSubmitted(true);
      } else {
        setError("Sorry, that didn't go through. Please try again.");
      }
    } catch {
      setError("Sorry, that didn't go through. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" className="relative bg-teal overflow-hidden">
      <div className="relative container mx-auto px-4 lg:px-8 py-20 text-center">
        <h2 className="text-3xl md:text-4xl font-heading font-bold text-secondary-foreground">
          Be First In the Door.
        </h2>
        <p className="mt-4 text-secondary-foreground max-w-lg mx-auto">
          Join the list for early access, launch day discounts, and founding member rewards.
        </p>

        {submitted ? (
          <div className="mt-8 bg-secondary-foreground/15 rounded-2xl p-6 max-w-md mx-auto">
            <p className="text-secondary-foreground font-medium">You're on the list! We'll be in touch soon.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-8 max-w-md mx-auto text-left">
            <label htmlFor="waitlist-email" className="block text-sm font-medium text-secondary-foreground mb-2">
              Email address
            </label>
            <div className="flex flex-col sm:flex-row gap-3">
              <input
                id="waitlist-email"
                name="email"
                type="email"
                required
                placeholder="your@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                disabled={submitting}
                autoComplete="email"
                className="flex-1 px-5 py-3 rounded-full bg-white text-primary placeholder:text-muted-foreground border-2 border-white focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-primary-foreground disabled:opacity-70"
              />
              <button
                type="submit"
                disabled={submitting}
                className="px-8 py-3 rounded-full bg-primary text-primary-foreground font-medium hover:opacity-90 transition-opacity disabled:opacity-70 disabled:cursor-not-allowed focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-primary-foreground"
              >
                {submitting ? "Sending..." : "Get Early Access"}
              </button>
            </div>
          </form>
        )}

        {error && !submitted && (
          <p className="mt-3 text-sm text-secondary-foreground" role="alert">
            {error}
          </p>
        )}

        <p className="mt-4 text-sm text-secondary-foreground max-w-md mx-auto">
          We'll only use your email for Laundry Lounge updates. See our{" "}
          <Link
            to="/privacy"
            className="underline font-medium hover:text-primary-foreground focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-primary-foreground"
          >
            Privacy Policy
          </Link>
          .
        </p>

        <p className="mt-4 text-sm text-secondary-foreground">
          No spam. Just real updates from your new favorite spot in Meridian.
        </p>
      </div>
    </section>
  );
};

export default EmailCapture;
