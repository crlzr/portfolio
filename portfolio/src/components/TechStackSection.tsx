const groups = [
  {
    title: "Frontend",
    items: ["React", "TypeScript", "JavaScript", "Redux", "Tailwind CSS"],
  },
  {
    title: "Backend",
    items: ["Node.js", "GraphQL", "PostgreSQL", "REST APIs"],
  },
  {
    title: "Testing & Tools",
    items: ["Jest", "Cucumber", "Git", "GitHub Actions", "Selenium"],
  },
];

export function TechStackSection() {
  return (
    <section
      id="tech-stack"
      className="rounded-3xl bg-navy p-5 text-linen sm:p-8 md:p-12"
    >
      <div className="grid gap-8 lg:grid-cols-[auto_1fr] lg:gap-12">
        <div>
          <p className="font-label text-sm font-medium tracking-widest text-pink uppercase">
            04 · Tech stack
          </p>
          <h2 className="mt-2 font-body text-4xl font-bold tracking-tight md:text-5xl">
            My tech stack.
          </h2>
        </div>

        <div className="grid gap-8 border-t border-linen/30 pt-8 sm:grid-cols-3 sm:divide-x sm:divide-linen/30 lg:border-t-0 lg:border-l lg:border-linen/30 lg:pt-0">
          {groups.map((group) => (
            <div key={group.title} className="sm:px-6 sm:first:pl-0 lg:px-8 lg:first:pl-8">
              <h3 className="font-label text-sm font-bold tracking-widest text-pink uppercase">
                {group.title}
              </h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="rounded-full bg-linen px-4 py-1.5 font-label text-sm font-medium text-navy"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
