"use client";

import GooeyNav from "@/components/GooeyNav";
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

  const handleGoToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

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
            particleCount={15}
            particleDistances={[90, 10]}
            particleR={100}
            initialActiveIndex={0}
            animationTime={600}
            timeVariance={300}
            colors={[1, 2, 3, 1, 2, 3, 1, 4]}
          />
        </div>

        <div>
          <a href="/Masad_Rayan_CV(Full Stack Developer)_copy.pdf" download="Masad_Rayan_CV(Full Stack Developer)_copy.pdf">
            <span className="text-white btn bg-[#FF500599] px-4 py-2 rounded-lg font-funnel font-semibold text-lg cursor-pointer hover:scale-105 hover:text-white">
              Download CV
            </span>
          </a>
        </div>
      </nav>
    </div>
  );
};

export default Navbar;
