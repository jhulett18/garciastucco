'use client'

import Image from "next/image";
import { useEffect, useRef } from "react";
import type PhotoSwipe from "photoswipe";
import "photoswipe/style.css";

const comparison = "/assets/images/chimney-restoration.png";
const crew = "/assets/images/garcia-crew.jpeg";
const slides = [
  { src: comparison, width: 1080, height: 1350, alt: "Damaged chimney stucco beside its restored finish" },
  { src: crew, width: 5712, height: 4284, alt: "Garcia crew applying stucco to a chimney" },
];

export function ProjectGallery() {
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
      const instance = new Viewer({ dataSource: slides, index, returnFocus: false });
      viewer.current = instance;
      instance.on("destroy", () => {
        viewer.current = undefined;
        requestAnimationFrame(() => { if (mounted.current) trigger.focus({ preventScroll: true }); });
      });
      instance.init();
    } catch {
      window.location.assign(slides[index].src);
    } finally {
      loading.current = false;
    }
  }

  return (
    <section id="projects" className="mx-auto max-w-7xl scroll-mt-24 px-4 py-12 lg:px-8">
      <h2 className="text-3xl font-semibold tracking-tight">Project photos</h2>
      <div className="mt-5 grid items-start gap-6 md:grid-cols-[2fr_1fr]">
        <figure>
          <a href={comparison} onClick={(event) => { if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return; event.preventDefault(); void enlarge(0, event.currentTarget); }}
            aria-label="Enlarge the chimney restoration comparison" className="grid gap-2 min-[480px]:grid-cols-2">
            {["Before", "After"].map((label, index) => (
              <div key={label} className="relative aspect-[510/720] max-h-[26rem] overflow-hidden rounded bg-muted">
                <div className="absolute inset-x-0 top-1/2 aspect-[510/720] -translate-y-1/2">
                  <Image src={comparison} width={1080} height={1350} alt="" sizes="(max-width: 479px) 200vw, (max-width: 767px) 100vw, 850px"
                    className="absolute -top-[30%] w-[211.77%] max-w-none" style={{ left: index ? "-107.06%" : "-4.71%" }} />
                </div>
                <span className="absolute left-3 top-3 rounded bg-background px-2 py-1 text-sm font-medium">{label}</span>
              </div>
            ))}
          </a>
          <figcaption className="mt-3 font-medium">Chimney stucco repair and restoration</figcaption>
        </figure>
        <figure>
          <a href={crew} onClick={(event) => { if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return; event.preventDefault(); void enlarge(1, event.currentTarget); }}
            aria-label="Enlarge the crew at work photo" className="block">
            <Image src={crew} width={5712} height={4284} alt={slides[1].alt} sizes="(max-width: 767px) 95vw, 400px" className="aspect-[4/3] w-full rounded object-cover" />
          </a>
          <figcaption className="mt-3 font-medium">Crew at work</figcaption>
        </figure>
      </div>
      <div className="mt-6 grid gap-3 sm:grid-cols-2">
        {["Stucco repair", "Stucco installation"].map((title) => (
          <p key={title} className="rounded border border-dashed p-3 text-sm">{title} <span className="text-muted-foreground">· Project photo coming soon</span></p>
        ))}
      </div>
    </section>
  );
}
