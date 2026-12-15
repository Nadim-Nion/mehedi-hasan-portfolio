import { ArrowUpRight, Menu, X, Waves } from "lucide-react";
import { nav } from "../data/portfolio";
import { useActiveSection } from "../hooks/useActiveSection";
import { useEffect, useRef, useState } from "react";
export function Header() {
  const active = useActiveSection();
  const [menu, setMenuOpen] = useState(false);
  const header = useRef<HTMLElement>(null);
  useEffect(() => {
    if (!menu) return;
    function closeOutside(event: PointerEvent) {
      if (!header.current?.contains(event.target as Node)) setMenuOpen(false);
    }
    document.addEventListener("pointerdown", closeOutside);
    return () => document.removeEventListener("pointerdown", closeOutside);
  }, [menu]);
  return (
    <header
      ref={header}
      className="sticky top-0 z-20 bg-white border-b border-black/5"
      onKeyDown={(e) => {
        if (e.key === "Escape") setMenuOpen(false);
      }}
    >
      <div className="wrap h-19 flex items-center justify-between">
        <a
          href="#Home"
          className="flex items-center gap-2 text-xl font-bold tracking-tight"
          onClick={() => setMenuOpen(false)}
        >
          <Waves size={32} color="#087969" />
          Mehedi Hasan
        </a>
        <button
          className="lg:hidden"
          aria-label="Toggle menu"
          aria-expanded={menu}
          onClick={() => setMenuOpen(!menu)}
        >
          {menu ? <X /> : <Menu />}
        </button>
        <nav
          className={
            (menu ? "flex" : "hidden") +
            " absolute top-full left-0 w-full bg-white flex-col p-6 shadow-lg lg:static lg:w-auto lg:p-0 lg:shadow-none lg:flex lg:flex-row lg:items-center gap-4 xl:gap-7 text-sm font-medium"
          }
        >
          {nav.map((n) => (
            <a
              key={n}
              aria-current={active === n ? "location" : undefined}
              className={
                n === "Contact"
                  ? "btn"
                  : active === n
                    ? "text-teal-700 underline underline-offset-8"
                    : "hover:text-teal-700"
              }
              href={"#" + n}
              onClick={() => setMenuOpen(false)}
            >
              {n}
              {n === "Contact" && <ArrowUpRight size={16} />}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
