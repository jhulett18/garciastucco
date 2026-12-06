import Image from "next/image";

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
        <h1 className="text-4xl font-semibold tracking-tight lg:text-5xl">Stucco repair &amp; installation in Okeechobee</h1>
        <p className="text-lg text-muted-foreground">Serving Lake Placid, Sebring, and nearby communities.</p>
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
          <a href="tel:+18634479805" className="inline-flex min-h-11 items-center rounded bg-[#923e2b] px-5 text-white">Call for an estimate</a>
          <a href="#projects" className="inline-flex min-h-11 items-center underline underline-offset-4">See projects</a>
        </div>
      </div>
    </section>
  );
}
