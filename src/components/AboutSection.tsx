export function AboutSection() {
  return (
    <section
      id="about"
      className="scroll-mt-24 px-5 py-16 sm:px-8 md:px-12 md:py-24"
    >
      <p className="font-label text-sm font-medium tracking-widest text-pink uppercase">
        03 · About
      </p>
      <h2 className="mt-2 font-body text-4xl font-bold tracking-tight md:text-5xl">
        About me.
      </h2>

      <div className="mt-10 grid gap-10 md:grid-cols-[3fr_2fr] md:gap-16">
        <p className="font-body text-xl leading-snug font-medium tracking-tight md:text-2xl lg:text-3xl">
          I'm a Software Engineer based in Melbourne, Australia, building and
          maintaining customer-facing web applications in a large-scale
          enterprise environment. I work within established architectures and
          collaborate with cross-functional teams to deliver production
          features. I'm well-versed in agentic engineering and I care about
          using it with good tests and security best practices.
        </p>

        <div className="divide-y divide-navy border-t border-navy font-body text-lg">
          <p className="py-6">
            I transitioned into software engineering from a business law
            background and completed an intensive, project-based software
            engineering program at Holberton School.
          </p>
          <p className="pt-6">
            I love developing new technical skills and learning from talented
            peers who value teamwork and collaboration as much as I do.
          </p>
        </div>
      </div>
    </section>
  );
}
