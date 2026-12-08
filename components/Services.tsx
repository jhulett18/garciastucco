import { StuccoRepairIllustration } from "./StuccoRepairIllustration";

const services = [
  {
    title: "Stucco repair",
    description: "Repair cracks, chips, and damaged areas, with attention to matching the surrounding finish.",
    artwork: "M47 3 35 24l9 13-16 12 6 19-14 10M35 24l-13-3-9-13m31 29 14-4 12 9M28 49l-12 5-10-4m28 18 18 1 10 9",
    tilt: "-rotate-6",
  },
  {
    title: "New installation",
    description: "Apply stucco to new construction and home additions.",
    artwork: "M8 11h61v54H8zm0 18h61M8 47h61M28 11v18m21 0v18M28 47v18M14 71h61V17",
    tilt: "rotate-6",
  },
  {
    title: "Restoration",
    description: "Restore worn exteriors and surfaces damaged by Florida weather.",
    artwork: "m10 62 33-35 29 24-62 11Zm29-28 8-12 13 6m-8-4 8-12c3-5 10-1 8 4l-7 13M15 70q26 4 53-11M22 77q27 1 49-10",
    tilt: "-rotate-12",
  },
  {
    title: "Painting and finishing",
    description: "Prepare and repaint exterior stucco or update its texture and finish.",
    artwork: "M12 13h42a5 5 0 0 1 5 5v11a5 5 0 0 1-5 5H12a5 5 0 0 1-5-5V18a5 5 0 0 1 5-5Zm47 10h10v20H36v12m-5 0h10v20H31zM14 19h31",
    tilt: "rotate-12",
  },
];

export function Services() {
  return (
    <section id="services" className="relative isolate mx-auto max-w-7xl scroll-mt-24 overflow-hidden rounded bg-muted px-4 py-12 lg:px-8">
      <StuccoRepairIllustration />
      <svg aria-hidden="true" focusable="false" viewBox="0 0 180 68" className="pointer-events-none absolute -bottom-4 -left-6 h-16 w-44 -rotate-6 text-[#923e2b] opacity-25 sm:left-[12%]" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
        <path d="M2 41Q49 5 151 5M7 51Q61 16 176 16M22 58q62-30 131-28M38 62q54-19 110-17M74 61l38-6" />
      </svg>
      <h2 className="relative max-w-[65%] text-3xl font-semibold tracking-tight">Stucco services</h2>
      <p className="relative mt-3 max-w-xl border-l-4 border-[#923e2b] pl-3 text-sm"><strong>Traditional stucco only.</strong> We do not use EIFS (synthetic stucco) or other stucco systems.</p>
      <div className="relative mt-6 grid gap-x-8 gap-y-4 rounded bg-background p-4 sm:grid-cols-2 sm:p-6">
        {services.map(({ title, description, artwork, tilt }) => (
          <div key={title} className="relative border-t py-4 pr-14 sm:pr-16 lg:pr-24">
            <svg aria-hidden="true" focusable="false" viewBox="0 0 80 80" className={`pointer-events-none absolute right-0 top-5 h-11 w-11 text-[#923e2b] opacity-40 sm:h-14 sm:w-14 lg:right-2 lg:h-[4.5rem] lg:w-[4.5rem] ${tilt}`} fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
              <path d={artwork} />
            </svg>
            <h3 className="text-xl font-medium">{title}</h3>
            <p className="mt-2 text-muted-foreground">{description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
