import { useCallback, useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";
import Footer from "@/components/Footer";
import MobileBottomBar from "@/components/MobileBottomBar";
import Navbar from "@/components/Navbar";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import { galleryPhotos } from "@/lib/galleryPhotos";

const Gallery = () => {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const activePhoto = activeIndex === null ? null : galleryPhotos[activeIndex];

  const closeLightbox = useCallback(() => setActiveIndex(null), []);

  const showPrevious = useCallback(() => {
    setActiveIndex((current) => {
      if (current === null) return current;
      return (current - 1 + galleryPhotos.length) % galleryPhotos.length;
    });
  }, []);

  const showNext = useCallback(() => {
    setActiveIndex((current) => {
      if (current === null) return current;
      return (current + 1) % galleryPhotos.length;
    });
  }, []);

  useEffect(() => {
    if (activeIndex === null) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        showPrevious();
      }
      if (event.key === "ArrowRight") {
        event.preventDefault();
        showNext();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeIndex, showNext, showPrevious]);

  return (
    <div className="min-h-screen overflow-x-hidden">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>
      <Navbar />
      <main id="main-content" tabIndex={-1} className="outline-none">
        <section className="bg-background linen-texture">
          <div className="container mx-auto px-4 lg:px-8 py-16 md:py-20">
            <p className="text-xs font-bold tracking-widest uppercase text-teal">The Build</p>
            <h1 className="mt-3 text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-primary">
              Construction Gallery
            </h1>
            <p className="mt-4 max-w-3xl text-muted-foreground leading-relaxed">
              Real progress photos from our build at 2263 E Fairview Ave in Meridian, from the empty dirt floor to framing and plumbing rough-in.
            </p>

            <div className="mt-12 grid gap-6 md:grid-cols-2">
              {galleryPhotos.map((photo, index) => (
                <article
                  key={photo.file}
                  className="overflow-hidden rounded-2xl bg-card shadow-warm"
                >
                  <button
                    type="button"
                    onClick={() => setActiveIndex(index)}
                    className="block w-full text-left focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-primary"
                    aria-label={`View larger photo: ${photo.title}`}
                  >
                    <img
                      src={photo.src}
                      alt={photo.alt}
                      width={photo.width}
                      height={photo.height}
                      className="aspect-[4/3] w-full object-cover"
                    />
                  </button>
                  <div className="p-5 md:p-6">
                    <span className="inline-flex rounded-full bg-teal-light px-3 py-1 text-xs font-bold tracking-widest uppercase text-teal">
                      {photo.stage}
                    </span>
                    <h2 className="mt-3 text-xl font-heading font-bold text-primary">{photo.title}</h2>
                    <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{photo.caption}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-teal">
          <div className="container mx-auto px-4 lg:px-8 py-16 text-center">
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-secondary-foreground">
              Want to know when the doors open?
            </h2>
            <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Link
                to="/#contact"
                className="inline-flex min-h-11 items-center justify-center px-8 py-3 rounded-full bg-primary text-primary-foreground font-medium hover:opacity-90 transition-opacity focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-primary-foreground"
              >
                Join the Waitlist
              </Link>
              <a
                href="https://www.instagram.com/laundryloungemeridian/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center justify-center px-8 py-3 rounded-full border-2 border-secondary-foreground text-secondary-foreground font-medium hover:bg-secondary-foreground hover:text-teal transition-colors focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-primary-foreground"
              >
                Follow @laundryloungemeridian
              </a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <MobileBottomBar />

      <Dialog open={activePhoto !== null} onOpenChange={(open) => !open && closeLightbox()}>
        <DialogContent className="max-h-[92vh] w-[calc(100%-1.5rem)] max-w-4xl overflow-y-auto border-border bg-background p-4 sm:p-6">
          {activePhoto && (
            <>
              <DialogTitle className="pr-10 font-heading text-xl font-bold text-primary md:text-2xl">
                {activePhoto.title}
              </DialogTitle>
              <DialogDescription className="text-sm text-muted-foreground leading-relaxed">
                {activePhoto.caption}
              </DialogDescription>
              <img
                src={activePhoto.src}
                alt={activePhoto.alt}
                width={activePhoto.width}
                height={activePhoto.height}
                className="mt-2 max-h-[60vh] w-full rounded-xl object-contain bg-light-gray"
              />
              <div className="mt-2 flex flex-wrap items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={showPrevious}
                  className="inline-flex min-h-11 items-center gap-2 rounded-full border-2 border-primary px-4 py-2 text-sm font-medium text-primary hover:bg-primary hover:text-primary-foreground focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-primary"
                >
                  <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                  Previous
                </button>
                <p className="text-sm font-medium text-primary">
                  {activeIndex !== null ? `${activeIndex + 1} of ${galleryPhotos.length}` : ""}
                </p>
                <button
                  type="button"
                  onClick={showNext}
                  className="inline-flex min-h-11 items-center gap-2 rounded-full border-2 border-primary px-4 py-2 text-sm font-medium text-primary hover:bg-primary hover:text-primary-foreground focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-primary"
                >
                  Next
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
              <button
                type="button"
                onClick={closeLightbox}
                className="inline-flex min-h-11 items-center justify-center self-start rounded-full bg-teal px-6 py-2 text-sm font-medium text-secondary-foreground hover:opacity-90 focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                Close
              </button>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default Gallery;
