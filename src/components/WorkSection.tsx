import { useState } from "react";
import { projects } from "../projects";

const placeholderClass =
  "border-b-2 border-navy/30 pb-0.5 font-label text-sm font-semibold text-navy/60";

const linkClass =
  "border-b-2 border-navy pb-0.5 font-label text-sm font-semibold transition-colors hover:border-pink";

const arrowButtonClass =
  "flex size-12 items-center justify-center rounded-full border-2 border-linen text-xl text-linen transition-[border-color,background-color,transform] hover:border-pink hover:bg-pink active:scale-95 active:border-pink active:bg-pink";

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
          <h2 className="font-body text-4xl font-bold tracking-tight md:text-5xl">
            Things I’ve built.
          </h2>
        </div>
        <div className="flex items-center gap-4">
          <span aria-live="polite" className="font-label text-sm">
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

      <article className="mt-8 flex flex-col gap-6 rounded-2xl bg-linen p-4 text-navy sm:p-6 md:mt-10 md:gap-8 md:p-10">
        <div>
          <h3 className="font-body text-3xl font-bold tracking-tight break-words md:text-4xl">
            {project.name}
          </h3>
          <p className="mt-3 max-w-2xl font-body text-lg">
            {project.description}
          </p>
        </div>
        {project.videoUrl && (
          <video
            key={project.videoUrl}
            controls
            preload="metadata"
            poster={project.posterUrl}
            aria-label={`${project.name} demo video`}
            className="aspect-video w-full rounded-xl bg-navy"
          >
            <source src={project.videoUrl} type="video/mp4" />
            {project.captionsUrl && (
              <track
                kind="captions"
                src={project.captionsUrl}
                srcLang="en"
                label="English"
                default
              />
            )}
          </video>
        )}
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <ul className="flex flex-wrap gap-2" aria-label="Technologies">
            {project.tags.map((tag) => (
              <li
                key={tag}
                className="rounded-full border border-navy px-3 py-1 font-label text-sm"
              >
                {tag}
              </li>
            ))}
          </ul>
          <div className="flex flex-wrap gap-x-8 gap-y-3">
            {project.howItWorksUrl && (
              <a
                href={project.howItWorksUrl}
                target="_blank"
                rel="noreferrer"
                className={linkClass}
              >
                How it works
              </a>
            )}
            {project.githubUrl ? (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                className={linkClass}
              >
                GitHub
              </a>
            ) : (
              <span className={placeholderClass}>GitHub link coming soon</span>
            )}
            {project.projectUrl && (
              <a
                href={project.projectUrl}
                target="_blank"
                rel="noreferrer"
                className={linkClass}
              >
                Live project
              </a>
            )}
          </div>
        </div>
        {project.engineering && (
          <div className="border-t border-navy/30 pt-8">
            <div className="grid gap-8 md:grid-cols-2">
              {project.engineering.groups.map((group) => (
                <div key={group.title}>
                  <h4 className="inline-block rounded-sm bg-pink px-2 py-0.5 font-label text-sm font-bold">
                    {group.title}
                  </h4>
                  <ul className="mt-3 space-y-2 font-body text-base">
                    {group.items.map((item) => (
                      <li key={item} className="flex gap-3">
                        <span aria-hidden="true" className="text-pink">
                          ✓
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        )}
      </article>
    </section>
  );
}
