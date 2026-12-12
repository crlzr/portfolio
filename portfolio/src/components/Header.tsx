import { useEffect, useState } from "react";

const navItems = [
  { label: "Work", id: "work" },
  { label: "About", id: "about" },
  { label: "Contact", id: "contact" },
];

// Every section after the hero, in page order, so the nav can tell when a
// section without a menu item (tech stack) is the one on screen.
const trackedIds = ["work", "about", "tech-stack", "contact"];

function useActiveSection(ids: string[]) {
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    const update = () => {
      const line = window.innerHeight * 0.35;
      let current: string | null = null;

      for (const id of ids) {
        const element = document.getElementById(id);
        if (element && element.getBoundingClientRect().top <= line) {
          current = id;
        }
      }

      const { scrollHeight } = document.documentElement;
      const atBottom =
        scrollHeight > window.innerHeight &&
        window.innerHeight + window.scrollY >= scrollHeight - 2;
      if (atBottom) current = ids[ids.length - 1];

      setActive(current);
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [ids]);

  return active;
}

export function Header() {
  const active = useActiveSection(trackedIds);

  return (
    <header className="sticky top-0 z-50 bg-linen px-5 pt-3 sm:px-8 md:px-12">
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-3 border-b border-navy pb-4">
        <a
          href="#top"
          className="font-body text-xl font-extrabold tracking-tight uppercase sm:text-2xl md:text-3xl"
        >
          Carole ZR<span className="text-pink">.</span>
        </a>
        <nav aria-label="Main">
          <ul className="flex gap-3 font-label text-xs font-bold tracking-wider uppercase sm:gap-4 md:gap-6 md:tracking-widest">
            {navItems.map(({ label, id }) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  aria-current={active === id ? "location" : undefined}
                  className="border-b-2 border-transparent pb-1 transition-colors hover:border-pink aria-[current=location]:border-pink"
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
