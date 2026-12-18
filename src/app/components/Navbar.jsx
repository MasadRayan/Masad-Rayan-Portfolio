"use client";

import GooeyNav from "@/components/GooeyNav";
import { Menu, X } from "lucide-react";
import React, { useEffect, useState } from "react";

const Navbar = () => {
  const items = [
    { label: "Home", href: "#home" },
    { label: "About Me", href: "#aboutMe" },
    { label: "Experience", href: "#experience" },
    { label: "Skills", href: "#skills" },
    { label: "Projects", href: "#projects" },
    { label: "Contact", href: "#contact" },
  ];

  const [activeIndex, setActiveIndex] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleGoToTop = () => {
    setMobileMenuOpen(false);
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") setMobileMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileMenuOpen]);

  useEffect(() => {
    const sections = items
      .map((item, index) => ({ el: document.querySelector(item.href), index }))
      .filter(({ el }) => Boolean(el));

    if (sections.length === 0) return;

    const indexByEl = new Map(sections.map(({ el, index }) => [el, index]));

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = indexByEl.get(entry.target);
            if (index !== undefined) setActiveIndex(index);
          }
        });
      },
      {
        root: null,
        rootMargin: "-40% 0px -50% 0px",
        threshold: 0,
      }
    );

    sections.forEach(({ el }) => observer.observe(el));

    return () => observer.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);


  return (
    <div className="px-3 md:px-10 sticky top-0 z-100 bg-black/85 border-b border-white/10">
      <nav className="flex justify-between items-center py-5">

        <p onClick={handleGoToTop} className="text-xl font-bold font-funnel text-white cursor-pointer">
          Masad Rayan
        </p>

        <div className="hidden md:block">
          <GooeyNav
            items={items}
            activeIndex={activeIndex}
            setActiveIndex={setActiveIndex}
          />
        </div>

        <div className="flex items-center gap-3">
          <a href="/Masad_Rayan_CV(Full Stack Developer)_copy.pdf" download="Masad_Rayan_CV(Full Stack Developer)_copy.pdf">
            <span className="inline-block text-white bg-[#FF500599] px-4 py-2 rounded-lg font-funnel font-semibold text-base md:text-lg cursor-pointer transition-transform hover:scale-105 hover:text-white">
              Download CV
            </span>
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileMenuOpen}
            className="md:hidden flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg border border-white/15 bg-white/5 text-white transition-colors hover:bg-white/10"
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      {/* Mobile navigation dropdown */}
      {mobileMenuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="md:hidden border-t border-white/10 pb-4 pt-2"
        >
          <ul className="flex flex-col gap-1">
            {items.map((item, index) => {
              const isActive = activeIndex === index;
              return (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={() => {
                      setActiveIndex(index);
                      setMobileMenuOpen(false);
                    }}
                    className={`block rounded-lg px-4 py-2.5 text-sm font-medium transition-colors ${
                      isActive
                        ? "bg-white text-black"
                        : "text-white/85 hover:bg-white/10 hover:text-white"
                    }`}
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
      )}
    </div>
  );
};

export default Navbar;
