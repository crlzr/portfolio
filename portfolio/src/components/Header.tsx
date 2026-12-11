const navItems = ["Work", "About", "Contact"];

export function Header() {
  return (
    <header className="flex items-center justify-between border-b border-navy pb-4">
      <span className="font-body text-3xl font-extrabold tracking-tight uppercase">
        Carole ZR<span className="text-pink">.</span>
      </span>
      <nav aria-label="Main">
        <ul className="flex gap-6 font-label text-xs font-bold tracking-widest uppercase">
          {navItems.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
