import { useEffect } from "react";
import { Link } from "react-router-dom";
import logo from "@/assets/laundry-lounge-logo.png";

const Terms = () => {
  useEffect(() => {
    document.title = "Terms of Use | The Laundry Lounge";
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
          <h1 className="mt-3 text-3xl md:text-4xl font-heading font-bold text-primary">Terms of Use</h1>
          <p className="mt-3 text-sm font-medium text-foreground">Effective date: December 27, 2026</p>
          <p className="mt-4 text-muted-foreground leading-relaxed">
            These terms explain how you may use laundryloungemeridian.com, the pre-launch website for
            The Laundry Lounge in Meridian, Idaho.
          </p>

          <section className="mt-10">
            <h2 className="text-2xl font-heading font-bold text-primary">Informational pre-launch site</h2>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              laundryloungemeridian.com shares information about The Laundry Lounge in Meridian,
              Idaho. Planned services, amenities, pricing, and launch offers are subject to change
              before opening.
            </p>
          </section>

          <section className="mt-10">
            <h2 className="text-2xl font-heading font-bold text-primary">Waitlist</h2>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              Joining the waitlist is optional and email-only. You can unsubscribe anytime.
            </p>
          </section>

          <section className="mt-10">
            <h2 className="text-2xl font-heading font-bold text-primary">Acceptable use and intellectual property</h2>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              Site content and branding belong to The Laundry Lounge. Do not misuse or disrupt the
              site, including by attempting to interfere with its operation or by copying branding
              without permission.
            </p>
          </section>

          <section className="mt-10">
            <h2 className="text-2xl font-heading font-bold text-primary">Third-party links</h2>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              Links to Instagram and Facebook are governed by those sites' terms. We are not
              responsible for the content or practices of those third-party sites.
            </p>
          </section>

          <section className="mt-10">
            <h2 className="text-2xl font-heading font-bold text-primary">Disclaimers and governing law</h2>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              This site is provided "as is" without warranties. These terms are governed by Idaho
              law.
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

export default Terms;
