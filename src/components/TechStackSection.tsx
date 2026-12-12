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
  {
    title: "AI-assisted development",
    items: ["Claude", "GitHub Copilot", "MCP", "Agentic workflows"],
  },
];

export function TechStackSection() {
  return (
    <section
      id="tech-stack"
      className="scroll-mt-24 rounded-3xl bg-navy px-5 py-8 text-linen sm:px-8 sm:py-10 md:px-12 md:py-14"
    >
      <div className="grid gap-10 min-[1400px]:grid-cols-[auto_1fr] min-[1400px]:gap-14">
        <div>
          <p className="font-label text-sm font-medium tracking-widest text-pink uppercase">
            04 · Tech stack
          </p>
          <h2 className="mt-2 font-body text-4xl font-bold tracking-tight md:text-5xl">
            My tech stack.
          </h2>
        </div>

        <div className="grid gap-10 border-t border-linen/30 pt-10 min-[900px]:grid-cols-2 min-[900px]:gap-y-12 min-[1400px]:border-t-0 min-[1400px]:border-l min-[1400px]:border-linen/30 min-[1400px]:pt-0 min-[1400px]:pl-12">
          {groups.map((group) => (
            <div
              key={group.title}
              className="min-[900px]:even:border-l min-[900px]:even:border-linen/30 min-[900px]:even:pl-10"
            >
              <h3 className="font-label text-sm font-bold tracking-widest text-pink uppercase">
                {group.title}
              </h3>
              <ul className="mt-5 flex flex-wrap gap-2.5">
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
