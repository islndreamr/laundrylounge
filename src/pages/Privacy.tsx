import { useEffect } from "react";
import { Link } from "react-router-dom";
import logo from "@/assets/laundry-lounge-logo.png";

const Privacy = () => {
  useEffect(() => {
    document.title = "Privacy Policy | The Laundry Lounge";
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>
      <header className="border-b border-border">
        <div className="container mx-auto px-4 lg:px-8 py-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <Link
            to="/"
            className="inline-flex items-center focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-primary"
            aria-label="The Laundry Lounge Home"
          >
            <img
              src={logo}
              alt="The Laundry Lounge logo"
              className="h-12 md:h-14 w-auto"
              width={280}
              height={112}
            />
          </Link>
          <Link
            to="/"
            className="text-sm font-medium text-teal hover:underline focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            ← Back to home
          </Link>
        </div>
      </header>

      <main id="main-content" tabIndex={-1} className="container mx-auto px-4 lg:px-8 py-12 md:py-16 outline-none">
        <article className="max-w-3xl mx-auto">
          <p className="text-xs font-bold tracking-widest uppercase text-teal">The Laundry Lounge</p>
          <h1 className="mt-3 text-3xl md:text-4xl font-heading font-bold text-primary">Privacy Policy</h1>
          <p className="mt-3 text-sm font-medium text-foreground">Effective date: December 27, 2026</p>
          <p className="mt-4 text-muted-foreground leading-relaxed">
            This policy explains how The Laundry Lounge handles the email address you share on
            laundryloungemeridian.com. The waitlist collects email only, and we never text you from it.
          </p>

          <section className="mt-10">
            <h2 className="text-2xl font-heading font-bold text-primary">What we collect</h2>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              When you join the waitlist, we collect the email address you submit on
              laundryloungemeridian.com. We also receive basic request metadata, such as the time of
              the submission, that comes with sending that form.
            </p>
          </section>

          <section className="mt-10">
            <h2 className="text-2xl font-heading font-bold text-primary">How we use it</h2>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              We use your email to send Laundry Lounge updates, including opening announcements. We
              do not use your email for SMS or text messages.
            </p>
          </section>

          <section className="mt-10">
            <h2 className="text-2xl font-heading font-bold text-primary">Sharing</h2>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              We do not sell your email address, and we do not share it with third parties for their
              marketing. Your email is stored in our CRM/contact system solely so we can send Laundry
              Lounge updates.
            </p>
          </section>

          <section className="mt-10">
            <h2 className="text-2xl font-heading font-bold text-primary">Cookies and tracking</h2>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              laundryloungemeridian.com does not set advertising or analytics tracking cookies on
              load. Our website host (Netlify) and contact/CRM platform (GoHighLevel) process
              waitlist submissions and standard server request logs.
            </p>
          </section>

          <section className="mt-10">
            <h2 className="text-2xl font-heading font-bold text-primary">Retention and your choices</h2>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              We keep your email until you unsubscribe or ask us to delete it. Every email we send
              includes an unsubscribe link. You can also email us to access or delete your email
              address.
            </p>
          </section>

          <section className="mt-10">
            <h2 className="text-2xl font-heading font-bold text-primary">Changes to this policy</h2>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              If we update this policy, we will post the revised version here with a new effective
              date.
            </p>
          </section>

          <section className="mt-10">
            <h2 className="text-2xl font-heading font-bold text-primary">Contact</h2>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              The Laundry Lounge
              <br />
              2263 E Fairview Ave
              <br />
              Meridian, ID 83642
              <br />
              <a
                href="mailto:megan@mywealthmedia.com"
                className="text-teal hover:underline focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                megan@mywealthmedia.com
              </a>
            </p>
          </section>
        </article>
      </main>

      <footer className="border-t border-border">
        <div className="container mx-auto px-4 lg:px-8 py-8 text-center text-xs text-muted-foreground">
          © 2026 The Laundry Lounge | Meridian, Idaho
        </div>
      </footer>
    </div>
  );
};

export default Privacy;
