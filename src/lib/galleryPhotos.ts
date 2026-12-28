import sitePrep from "@/assets/gallery/01-site-prep.jpg";
import trenching from "@/assets/gallery/02-trenching.jpg";
import undergroundPlumbing from "@/assets/gallery/03-underground-plumbing.jpg";
import slabPour from "@/assets/gallery/04-slab-pour.jpg";
import concreteSlab from "@/assets/gallery/06-concrete-slab.jpg";
import wallFraming from "@/assets/gallery/07-wall-framing.jpg";
import framingRoughIn from "@/assets/gallery/08-framing-rough-in.jpg";

export type GalleryPhoto = {
  file: string;
  src: string;
  stage: string;
  title: string;
  caption: string;
  alt: string;
  width: number;
  height: number;
};

export const galleryPhotos: GalleryPhoto[] = [
  {
    file: "01-site-prep.jpg",
    src: sitePrep,
    stage: "Site Prep",
    title: "The empty space, ready to dig",
    caption: "A mini excavator sits in the open room before the floor went in, which is where the laundromat build started.",
    alt: "Wide view of an empty construction space with pink insulated walls, a dirt floor, and a green mini excavator.",
    width: 1600,
    height: 1200,
  },
  {
    file: "02-trenching.jpg",
    src: trenching,
    stage: "Trenching",
    title: "Digging out the floor",
    caption: "The dirt floor is dug up and piled so the underground lines for the washers can go in.",
    alt: "Construction interior with piles of dirt across the floor, pink insulated walls, and glass storefront doors in the background.",
    width: 1600,
    height: 1200,
  },
  {
    file: "03-underground-plumbing.jpg",
    src: undergroundPlumbing,
    stage: "Underground Plumbing",
    title: "Pipes coming up from the trench",
    caption: "White pipes rise out of the trench, the underground plumbing that will serve the washers.",
    alt: "White PVC pipes curving up from a dirt trench, with a green mini excavator and pink insulated walls behind them.",
    width: 1600,
    height: 1200,
  },
  {
    file: "04-slab-pour.jpg",
    src: slabPour,
    stage: "Concrete Slab Pour",
    title: "Pouring the new floor",
    caption: "Crew members finish the wet concrete that becomes the floor customers will walk on.",
    alt: "Workers kneeling on a freshly poured gray concrete slab inside the laundromat, with pink insulated walls and an orange cone in the foreground.",
    width: 1600,
    height: 1200,
  },
  {
    file: "06-concrete-slab.jpg",
    src: concreteSlab,
    stage: "Concrete Slab",
    title: "The new concrete floor",
    caption: "The slab is in, with pipe stub-ups left in place for the machines that will sit on this floor.",
    alt: "Finished gray concrete floor with white pipe stub-ups, a yellow safety vest, and glass storefront windows along the back wall.",
    width: 1600,
    height: 1200,
  },
  {
    file: "07-wall-framing.jpg",
    src: wallFraming,
    stage: "Wall Framing",
    title: "Walls starting to take shape",
    caption: "Metal stud walls go up in front of the glass-block storefront, dividing the big room into the spaces the laundromat needs.",
    alt: "Interior with metal stud wall framing, a glass-block storefront wall, and a concrete floor with cords and materials.",
    width: 1600,
    height: 1200,
  },
  {
    file: "08-framing-rough-in.jpg",
    src: framingRoughIn,
    stage: "Framing & Rough-In",
    title: "Framing and rough-in plumbing",
    caption: "Stud walls and white plumbing lines show the rooms and hookups being laid out before the finishes go on.",
    alt: "Metal stud partition framing with wood blocking and white plumbing pipes, with ceiling trusses above and tools on the floor.",
    width: 1600,
    height: 1200,
  },
];
