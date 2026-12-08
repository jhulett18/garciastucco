import rough from "roughjs";

const pen = rough.generator({ options: { seed: 48, roughness: 0.85, strokeWidth: 1.65, stroke: "currentColor" } });
const contactIcons = {
  phone: pen.path("M7 3 4 5c-2 2 1 8 5 12s10 7 12 5l2-3-5-4-2 2c-4-2-6-4-8-8l2-2Z"),
  email: pen.path("M3 6h20v15H3zM3 7l10 8 10-8"),
  message: pen.path("M13 3C7 3 3 7 3 12c0 3 1 5 4 7v4l4-3h2c6 0 10-4 10-8s-4-9-10-9ZM7 15l5-5 3 3 4-3"),
};

export function ContactSketch({ icon }: { icon: keyof typeof contactIcons }) {
  return (
    <svg viewBox="0 0 26 26" aria-hidden="true" className="h-6 w-6 shrink-0 motion-safe:transition-transform motion-safe:group-hover:-rotate-6 motion-safe:group-focus-visible:-rotate-6">
      {pen.toPaths(contactIcons[icon]).map(({ d, fill, stroke, strokeWidth }, index) => (
        <path key={index} d={d} fill={fill} stroke={stroke} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" />
      ))}
    </svg>
  );
}
