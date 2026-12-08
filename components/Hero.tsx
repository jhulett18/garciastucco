import Image from "next/image";
import { SocialProfiles } from "./SocialProfiles";
import rough from "roughjs";
import { ContactSketch } from "./ContactSketch";

const pen = rough.generator();
const hookBorder = pen.toPaths(pen.rectangle(4, 4, 312, 40, {
  seed: 27,
  roughness: 1.4,
  stroke: "currentColor",
  strokeWidth: 1.4,
}));

export function Hero() {
  return (
    <section className="pb-8 lg:pb-12">
      <div className="relative mx-auto aspect-[16/10] max-h-[24rem] w-full max-w-7xl overflow-hidden sm:aspect-[2/1]">
        <Image
          src="/assets/images/garcia-crew.jpeg"
          alt="Garcia’s crew applying stucco to a chimney"
          fill
          priority
          sizes="(max-width: 1280px) 100vw, 1280px"
          className="object-cover object-[50%_28%]"
        />
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 backdrop-blur-md [mask-image:linear-gradient(transparent,black)]" />
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-background to-transparent" />
      </div>
      <div className="mx-auto max-w-7xl space-y-4 px-4 lg:px-8">
        <h1 className="text-4xl font-semibold tracking-tight lg:text-5xl">Emergency Stucco Repair &amp; Installation</h1>
        <p className="max-w-2xl text-lg text-muted-foreground">
          <strong className="relative mb-1 inline-block max-w-full px-3 py-1.5 font-semibold text-foreground">
            <svg aria-hidden="true" viewBox="0 0 320 48" preserveAspectRatio="none" className="pointer-events-none absolute inset-0 h-full w-full text-[#923e2b] dark:text-[#eaa88d]">
              {hookBorder.map(({ d, fill, stroke, strokeWidth }) => (
                <path key={d} d={d} fill={fill} stroke={stroke} strokeWidth={strokeWidth} vectorEffect="non-scaling-stroke" />
              ))}
            </svg>
            Cracks, peeling stucco, or storm damage?
          </strong>{" "}
          <span className="block">Find out what needs fixing. Serving South &amp; Central Florida.</span>
        </p>
        <div className="flex flex-wrap gap-2 sm:gap-3">
          <a href="tel:+18634479805" className="group inline-flex min-h-11 items-center justify-center gap-2 rounded bg-[#923e2b] px-4 text-center font-medium text-white sm:px-5"><ContactSketch icon="phone" />Call for an estimate</a>
          <a href="mailto:garciaprostucco.office@gmail.com" className="group inline-flex min-h-11 items-center justify-center gap-2 rounded border border-input px-4 text-center font-medium hover:bg-muted sm:px-5"><ContactSketch icon="email" />Email Garcia</a>
          <a href="https://m.me/140060095866387" className="group inline-flex min-h-11 items-center justify-center gap-2 rounded border border-input px-4 text-center font-medium hover:bg-muted sm:px-5"><ContactSketch icon="message" />Message on Facebook</a>
        </div>
        <SocialProfiles />
      </div>
    </section>
  );
}
