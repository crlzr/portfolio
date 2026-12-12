import { Swoosh } from "./Swoosh";

export function ContactSection() {
  return (
    <section
      id="contact"
      className="relative mt-6 scroll-mt-24 overflow-hidden rounded-3xl bg-pink p-5 text-navy sm:p-8 md:mt-8 md:p-12"
    >
      <Swoosh className="pointer-events-none absolute top-0 left-0 hidden w-28 sm:block md:w-44" />

      <div className="relative grid gap-8 md:grid-cols-[auto_1fr] md:items-end md:gap-12">
        <div>
          <p className="font-label text-sm font-semibold tracking-widest uppercase">
            05 · Contact
          </p>
          <h2 className="mt-2 font-body text-4xl font-bold tracking-tight md:text-6xl">
            Let’s connect.
          </h2>
        </div>

        <div className="flex flex-col items-start gap-5 md:justify-self-end">
          <p className="max-w-xs font-body text-lg leading-snug md:text-xl">
            Want to talk? Reach out on LinkedIn.
          </p>
          <a
            href="https://www.linkedin.com/in/carolezenruffinen/"
            target="_blank"
            rel="noreferrer"
            className="border-b-2 border-navy pb-0.5 font-label text-sm font-semibold tracking-widest uppercase transition-colors hover:border-linen hover:text-linen"
          >
            LinkedIn ↗
          </a>
        </div>
      </div>

      <p className="relative mt-10 border-t border-navy pt-5 font-label text-sm tracking-widest md:mt-14">
        Designed &amp; built by Carole ZR.
      </p>
    </section>
  );
}
