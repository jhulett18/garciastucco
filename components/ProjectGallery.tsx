'use client'

import Image from "next/image";
import { useEffect, useRef, useState, type MouseEvent } from "react";
import type PhotoSwipe from "photoswipe";
import "photoswipe/style.css";
import { SocialProfiles } from "./SocialProfiles";

const comparison = "/assets/images/chimney-restoration.png";
const projectPhotos = [
  { file: "new-home-exterior", title: "New home exterior", alt: "Light stucco exterior across a new home with a two-car garage", width: 1440, height: 1080 },
  { file: "finished-front-exterior", title: "Single-story front exterior", alt: "Stucco exterior of a single-story home beside a paved drive", width: 1440, height: 1080 },
  { file: "entry-stucco-in-progress", title: "Entry stucco in progress", alt: "Work platforms and masked windows along a stucco entry", width: 1440, height: 1080 },
  { file: "finished-entry", title: "Covered front entry", alt: "Stucco around a covered front entry and bay window", width: 1080, height: 1440 },
  { file: "stucco-trim-detail", title: "Stucco and trim detail", alt: "Textured stucco beneath decorative white trim", width: 1440, height: 1080 },
  { file: "stucco-gable", title: "Stucco gable", alt: "Finished stucco and decorative trim under a gable roof", width: 1440, height: 1080 },
  { file: "side-elevation", title: "Side elevation", alt: "Light stucco along the side of a home", width: 1440, height: 1080 },
  { file: "courtyard-exterior", title: "Courtyard exterior", alt: "Light stucco wrapping a residential courtyard", width: 1440, height: 1080 },
  { file: "gray-side-wall", title: "Gray stucco side wall", alt: "Gray stucco along a side wall beside a driveway", width: 1440, height: 1080 },
  { file: "white-stucco-exterior", title: "White stucco exterior", alt: "White stucco surrounding a dark-framed window", width: 1440, height: 1080 },
  { file: "garage-and-entry", title: "Garage and front entry", alt: "Stucco exterior with an attached garage and covered entry", width: 1440, height: 1080 },
  { file: "warm-stucco-gable", title: "Warm stucco gable", alt: "Warm-toned stucco beneath a side gable", width: 1440, height: 1080 },
  { file: "entry-columns", title: "Entry columns", alt: "Stucco columns framing a covered entry", width: 1440, height: 1080 },
  { file: "stucco-garden-wall", title: "Garden wall", alt: "Low stucco wall along an outdoor living area", width: 1440, height: 1080 },
  { file: "gray-stucco-elevation", title: "Gray stucco exterior", alt: "Gray stucco framing windows along a lawn", width: 1440, height: 1080 },
  { file: "front-gable", title: "Front gable", alt: "Stucco around the windows and gable at the front of a home", width: 1080, height: 1440 },
  { file: "rear-wall-windows", title: "Rear wall with windows", alt: "Gray stucco wall with a row of windows", width: 1440, height: 1080 },
  { file: "side-wall-work", title: "Side wall in progress", alt: "Crew working along a side wall beside a lawn", width: 1440, height: 1080 },
  { file: "recessed-entry", title: "Recessed entry", alt: "Gray stucco around a recessed entry and walkway", width: 1440, height: 1080 },
  { file: "wall-with-scaffolding", title: "Wall with scaffolding", alt: "Scaffolding beside a stucco wall at a residential job site", width: 1440, height: 1080 },
  { file: "textured-side-wall", title: "Textured side wall", alt: "Textured gray stucco along a side yard", width: 1440, height: 1080 },
  { file: "covered-patio-ceiling", title: "Covered patio ceiling", alt: "Textured ceiling and fan above a covered patio", width: 1440, height: 1080 },
  { file: "exterior-wall-detail", title: "Exterior wall detail", alt: "Stucco wall and window below a roof overhang", width: 1080, height: 1440 },
  { file: "multi-story-stucco-work", title: "Multi-story work in progress", alt: "Scaffolding along a multi-story building", width: 1080, height: 1440 },
  { file: "brick-and-stucco-exterior", title: "Brick and stucco exterior", alt: "Residential exterior combining brick and stucco", width: 1080, height: 1440 },
].map((photo) => ({ ...photo, src: `/assets/images/projects/${photo.file}.webp` }));

const slides = [
  { src: comparison, width: 1080, height: 1350, alt: "Damaged chimney stucco beside its restored finish" },
  ...projectPhotos,
];

export function ProjectGallery() {
  const [expanded, setExpanded] = useState(false);
  const [hasOpened, setHasOpened] = useState(false);
  const revealButton = useRef<HTMLButtonElement>(null);
  const collapseButton = useRef<HTMLButtonElement>(null);
  const featured = projectPhotos[0];
  const viewer = useRef<PhotoSwipe>();
  const loading = useRef(false);
  const mounted = useRef(false);
  useEffect(() => {
    mounted.current = true;
    return () => { mounted.current = false; viewer.current?.destroy(); };
  }, []);

  async function enlarge(index: number, trigger: HTMLAnchorElement) {
    if (loading.current || viewer.current) return;
    loading.current = true;
    try {
      const { default: Viewer } = await import("photoswipe");
      if (!mounted.current) return;
      const instance = new Viewer({ dataSource: expanded ? slides : slides.slice(0, 2), index, returnFocus: false });
      viewer.current = instance;
      instance.on("destroy", () => {
        viewer.current = undefined;
        requestAnimationFrame(() => { if (mounted.current) trigger.focus({ preventScroll: true }); });
      });
      instance.init();
    } catch {
      window.location.assign(trigger.href);
    } finally {
      loading.current = false;
    }
  }

  function openPhoto(event: MouseEvent<HTMLAnchorElement>, index: number) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    void enlarge(index, event.currentTarget);
  }

  function togglePhotos(open: boolean) {
    if (open) setHasOpened(true);
    setExpanded(open);
    requestAnimationFrame(() => {
      const button = open ? collapseButton.current : revealButton.current;
      button?.focus({ preventScroll: true });
      if (!open && button && button.getBoundingClientRect().top < 96) {
        button.scrollIntoView({ block: "center" });
      }
    });
  }

  return (
    <section id="projects" className="mx-auto max-w-7xl scroll-mt-24 px-4 py-12 lg:px-8">
      <h2 className="text-3xl font-semibold tracking-tight">Project photos</h2>
      <div className="mt-5 grid gap-6 md:grid-cols-[2fr_1fr] md:gap-y-3">
        <figure className="md:row-span-2 md:grid md:[grid-template-rows:subgrid]">
          <a href={comparison} onClick={(event) => openPhoto(event, 0)}
            aria-label="Enlarge the chimney restoration comparison" className="grid grid-cols-2 gap-2">
            {["Before", "After"].map((label, index) => (
              <div key={label} className="relative aspect-[510/720] max-h-[26rem] overflow-hidden rounded bg-muted">
                <div className="absolute inset-x-0 top-1/2 aspect-[510/720] -translate-y-1/2">
                  <Image src={comparison} width={1080} height={1350} alt="" sizes="(max-width: 767px) 100vw, 850px"
                    className="absolute -top-[30%] w-[211.77%] max-w-none" style={{ left: index ? "-107.06%" : "-4.71%" }} />
                </div>
                <span className="absolute left-3 top-3 rounded bg-background px-2 py-1 text-sm font-medium">{label}</span>
              </div>
            ))}
          </a>
          <figcaption className="mt-3 font-medium md:mt-0">Chimney stucco repair and restoration</figcaption>
        </figure>
        <figure className="md:row-span-2 md:grid md:[grid-template-rows:subgrid]">
          <a href={featured.src} onClick={(event) => openPhoto(event, 1)} className="relative block overflow-hidden rounded">
            <Image src={featured.src} width={featured.width} height={featured.height} alt={featured.alt}
              sizes="(max-width: 767px) calc(100vw - 32px), 400px"
              className="aspect-[16/10] w-full object-cover md:absolute md:inset-0 md:aspect-auto md:h-full" />
          </a>
          <figcaption className="mt-3 font-medium md:mt-0">{featured.title}</figcaption>
        </figure>
      </div>
      {!expanded && (
        <div className="relative mt-4 flex justify-center pb-1 pt-5">
          <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 -top-4 h-16 bg-gradient-to-t from-background via-background/70 to-transparent backdrop-blur-[3px] [mask-image:linear-gradient(transparent,black_65%)]" />
          <button ref={revealButton} type="button" aria-expanded={false} aria-controls="more-project-photos"
            onClick={() => togglePhotos(true)}
            className="relative inline-flex min-h-11 w-full items-center justify-center rounded-md border border-input bg-background px-4 font-medium hover:bg-muted focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 sm:w-auto">
            See more project photos
          </button>
        </div>
      )}
      {expanded && (
        <div className="pointer-events-none sticky top-20 z-20 mt-4 flex justify-end">
          <button ref={collapseButton} type="button" aria-expanded={true} aria-controls="more-project-photos"
            onClick={() => togglePhotos(false)}
            className="pointer-events-auto inline-flex min-h-11 items-center rounded-full border border-input bg-background px-4 text-sm font-medium shadow-sm hover:bg-muted focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2">
            See less
          </button>
        </div>
      )}
      <div id="more-project-photos" aria-hidden={!expanded}
        className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out motion-reduce:transition-none ${expanded ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}>
        <div className="min-h-0 overflow-hidden">
          {hasOpened && (
            <div className="grid grid-cols-2 gap-x-3 gap-y-5 pb-2 pt-4 sm:gap-5 lg:grid-cols-3">
              {projectPhotos.slice(1).map((photo, index) => (
                <figure key={photo.src}>
                  <a href={photo.src} onClick={(event) => openPhoto(event, index + 2)} tabIndex={expanded ? undefined : -1} className="block rounded">
                    <Image src={photo.src} alt={photo.alt} width={photo.width} height={photo.height}
                      sizes="(max-width: 639px) calc((100vw - 44px) / 2), (max-width: 1023px) 50vw, 400px"
                      className="aspect-[4/3] w-full rounded object-cover" />
                  </a>
                  <figcaption className="mt-2 text-sm font-medium">{photo.title}</figcaption>
                </figure>
              ))}
            </div>
          )}
          {hasOpened && (
            <div className="mt-5 space-y-3 border-t pt-5 pb-2">
              <p className="max-w-xl"><strong>Does this look like your project?</strong> Follow Garcia for more stucco repairs, before-and-afters, and finished exteriors.</p>
              <SocialProfiles tabIndex={expanded ? undefined : -1} />
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
