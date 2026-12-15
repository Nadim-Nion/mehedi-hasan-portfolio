import { useEffect, useState } from "react";
import { nav } from "../data/portfolio";
export function useActiveSection() {
  const [active, setActive] = useState(nav[0]);
  useEffect(() => {
    const scroll = () =>
      setActive(
        window.innerHeight + window.scrollY >=
          document.documentElement.scrollHeight - 3
          ? "Contact"
          : nav
              .filter(
                (n) =>
                  document.getElementById(n)!.getBoundingClientRect().top < 150,
              )
              .pop() || "Home",
      );
    scroll();
    window.addEventListener("scroll", scroll);
    return () => window.removeEventListener("scroll", scroll);
  }, []);
  return active;
}
