import { useState } from "react";

const projects = [
  {
    name: "AutoRepConnect",
    description:
      "A platform connecting automotive repair businesses with customers.",
    tags: ["React", "GraphQL", "PostgreSQL", "Auth0"],
  },
  {
    name: "Share Circle",
    description: "A community app for sharing and discovering local services.",
    tags: ["React Native", "TypeScript", "Firebase"],
  },
];

const linkClass =
  "border-b-2 border-pink pb-0.5 font-label text-sm font-semibold tracking-widest uppercase hover:text-pink";

const arrowButtonClass =
  "flex size-12 items-center justify-center rounded-full border-2 border-linen text-xl text-linen transition-colors hover:border-pink hover:bg-pink";

export function WorkSection() {
  const [index, setIndex] = useState(0);
  const project = projects[index];

  const previous = () =>
    setIndex((i) => (i - 1 + projects.length) % projects.length);
  const next = () => setIndex((i) => (i + 1) % projects.length);

  return (
    <section
      id="work"
      className="scroll-mt-24 rounded-3xl bg-navy p-5 text-linen sm:p-8 md:p-12"
    >
      <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-4">
        <div>
          <p className="font-label text-sm font-medium tracking-widest text-pink uppercase">
            02 · Work
          </p>
          <h2 className="mt-2 font-body text-4xl font-bold tracking-tight md:text-5xl">
            Things I've built.
          </h2>
        </div>
        <div className="flex items-center gap-4">
          <span className="font-label text-sm tracking-widest">
            {String(index + 1).padStart(2, "0")} /{" "}
            {String(projects.length).padStart(2, "0")}
          </span>
          <button
            type="button"
            aria-label="Previous project"
            onClick={previous}
            className={arrowButtonClass}
          >
            ←
          </button>
          <button
            type="button"
            aria-label="Next project"
            onClick={next}
            className={arrowButtonClass}
          >
            →
          </button>
        </div>
      </div>

      <article className="mt-8 grid grid-cols-1 gap-6 rounded-2xl bg-linen p-4 text-navy sm:p-6 md:mt-10 md:grid-cols-2 md:gap-8 md:p-10">
        <div
          aria-hidden="true"
          className="flex min-h-64 items-center justify-center rounded-xl bg-navy/10 font-label text-sm tracking-widest uppercase"
        >
          Screenshot
        </div>
        <div className="flex flex-col justify-center">
          <h3 className="font-body text-3xl font-bold tracking-tight break-words md:text-4xl">
            {project.name}
          </h3>
          <p className="mt-4 max-w-md font-body text-lg">
            {project.description}
          </p>
          <ul className="mt-6 flex flex-wrap gap-2" aria-label="Technologies">
            {project.tags.map((tag) => (
              <li
                key={tag}
                className="rounded-full border border-navy px-3 py-1 font-label text-sm"
              >
                {tag}
              </li>
            ))}
          </ul>
          <div className="mt-8 flex gap-8">
            <a href="#" className={linkClass}>
              View project ↗
            </a>
            <a href="#" className={linkClass}>
              GitHub ↗
            </a>
          </div>
        </div>
      </article>
    </section>
  );
}
