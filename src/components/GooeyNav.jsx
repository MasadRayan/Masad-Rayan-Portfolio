"use client";
import { useRef, useEffect, useState } from "react";

const GooeyNav = ({ items, activeIndex, setActiveIndex }) => {
  const navRef = useRef(null);
  const [pill, setPill] = useState({ left: 0, width: 0, ready: false });

  useEffect(() => {
    const updatePill = () => {
      const activeEl = navRef.current?.children[activeIndex];
      if (!activeEl) return;
      setPill({
        left: activeEl.offsetLeft,
        width: activeEl.offsetWidth,
        ready: true,
      });
    };

    updatePill();

    if (!navRef.current) return;
    const ro = new ResizeObserver(updatePill);
    ro.observe(navRef.current);
    return () => ro.disconnect();
  }, [activeIndex, items.length]);

  return (
    <nav className="relative" aria-label="Primary">
      <div className="relative">
        {/* Sliding active pill indicator (compositor transform only) */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-0 bottom-0 left-0 rounded-full bg-white transition-[transform,width,opacity] duration-250 ease-out motion-reduce:transition-none"
          style={{
            transform: `translate3d(${pill.left}px, 0, 0)`,
            width: `${pill.width}px`,
            opacity: pill.ready ? 1 : 0,
          }}
        />

        <ul
          ref={navRef}
          className="relative z-10 m-0 flex list-none items-center gap-2 p-0"
        >
          {items.map((item, index) => {
            const isActive = activeIndex === index;
            return (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={() => setActiveIndex(index)}
                  className={`inline-block rounded-full px-4 py-2 text-sm font-medium transition-colors duration-200 outline-none focus-visible:ring-2 focus-visible:ring-[#FF5005] ${
                    isActive
                      ? "text-black"
                      : "text-white/85 hover:text-white"
                  }`}
                >
                  {item.label}
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </nav>
  );
};

export default GooeyNav;
