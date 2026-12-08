import { ContactSketch } from "./ContactSketch";

export function Contact() {
  return (
    <section id="contact" className="mx-auto max-w-5xl scroll-mt-24 px-4 py-16">
      <h2 className="text-3xl font-semibold tracking-tight">Let’s figure out what your home needs</h2>
      <p className="mt-3 max-w-2xl leading-relaxed text-muted-foreground">
        We’ll listen to what you’ve noticed, explain the work we recommend, and give you a fair quote so you know what you’re paying for. If you need help right away, call us and tell us what’s happening. We’ll help you figure out the next step.
      </p>
      <div className="mt-4 flex flex-col items-start gap-3 min-[460px]:flex-row min-[460px]:flex-wrap">
        <a className="group inline-flex min-h-12 w-full items-center gap-3 rounded bg-[#923e2b] px-5 font-medium text-white min-[460px]:w-auto" href="https://m.me/140060095866387">
          <ContactSketch icon="message" />
          Message on Facebook
        </a>
        <a className="group inline-flex min-h-12 w-full items-center gap-3 rounded border px-5 font-medium underline underline-offset-4 min-[460px]:w-auto" href="tel:+18634479805">
          <ContactSketch icon="phone" />
          Call (863) 447-9805
        </a>
        <a className="group inline-flex min-h-12 w-full items-center gap-3 rounded border px-5 font-medium underline underline-offset-4 min-[460px]:w-auto" href="mailto:garciaprostucco.office@gmail.com">
          <ContactSketch icon="email" />
          Email Garcia
        </a>
      </div>
    </section>
  );
}
