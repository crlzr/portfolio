const navItems = ["Work", "About", "Contact"];

export function Header() {
  return (
    <header className="flex flex-wrap items-center justify-between gap-x-4 gap-y-3 border-b border-navy pb-4">
      <span className="font-body text-xl font-extrabold tracking-tight uppercase sm:text-2xl md:text-3xl">
        Carole ZR<span className="text-pink">.</span>
      </span>
      <nav aria-label="Main">
        <ul className="flex gap-3 font-label text-xs font-bold tracking-wider uppercase sm:gap-4 md:gap-6 md:tracking-widest">
          {navItems.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
