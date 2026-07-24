"use client";

import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";

const links = [
  { label: "About Me", href: "#about" },
  { label: "Life Moments", href: "#moments" },
  { label: "Things I Love", href: "#loves" },
  { label: "AI Journey", href: "#ai-journey" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`navbar ${scrolled ? "navbar-scrolled" : ""}`}>
      <nav className="page-shell flex h-20 items-center justify-between">
        <a href="#home" className="logo" aria-label="Jimmy's Space home">
          Jimmy<span>.</span>
        </a>

        <div className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <a className="nav-link" href={link.href} key={link.href}>
              {link.label}
            </a>
          ))}
        </div>

        <button
          type="button"
          className="mobile-menu-button md:hidden"
          aria-label={open ? "关闭导航菜单" : "打开导航菜单"}
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X size={21} /> : <Menu size={21} />}
        </button>
      </nav>

      <div className={`mobile-menu md:hidden ${open ? "mobile-menu-open" : ""}`}>
        <div className="page-shell flex flex-col pb-5">
          {links.map((link) => (
            <a
              className="mobile-nav-link"
              href={link.href}
              key={link.href}
              onClick={() => setOpen(false)}
            >
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </header>
  );
}
