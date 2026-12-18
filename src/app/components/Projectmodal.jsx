"use client";

import React, { useEffect, useRef, useState } from "react";
import ImageWithSkeleton from "@/components/ImageWithSkeleton";
import { FaExternalLinkAlt, FaGithub, FaTimes } from "react-icons/fa";

const ProjectOverview = ({ selectedProject }) => {
  const { overview, duration, team, role } = selectedProject;

  return (
    <div className="flex h-full flex-col justify-between gap-6">
      {overview && (
        <div>
          <h3 className="mb-2 text-lg font-semibold text-white">Overview</h3>
          <p className="text-sm sm:text-base text-neutral-300 leading-relaxed">
            {overview}
          </p>
        </div>
      )}

      {(duration || team || role) && (
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          {duration && (
            <div className="rounded-xl border border-white/10 bg-white/5 p-4">
              <p className="text-xs uppercase tracking-wide text-neutral-400">
                Duration
              </p>
              <p className="mt-1 text-sm font-medium text-white">{duration}</p>
            </div>
          )}
          {team && (
            <div className="rounded-xl border border-white/10 bg-white/5 p-4">
              <p className="text-xs uppercase tracking-wide text-neutral-400">
                Team
              </p>
              <p className="mt-1 text-sm font-medium text-white">{team}</p>
            </div>
          )}
          {role && (
            <div className="rounded-xl border border-white/10 bg-white/5 p-4">
              <p className="text-xs uppercase tracking-wide text-neutral-400">
                Role
              </p>
              <p className="mt-1 text-sm font-medium text-white">{role}</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

const ProjectImageSwiper = ({ selectedProject }) => {
  const slides =
    selectedProject.images && selectedProject.images.length > 0
      ? selectedProject.images
      : [selectedProject.image];

  const [index, setIndex] = useState(0);

  useEffect(() => {
    setIndex(0);
  }, [selectedProject]);

  useEffect(() => {
    if (slides.length <= 1) return;
    const onKeyDown = (e) => {
      if (e.key === "ArrowLeft") {
        setIndex((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
      } else if (e.key === "ArrowRight") {
        setIndex((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [slides.length]);

  const goPrev = () =>
    setIndex((prev) => (prev === 0 ? slides.length - 1 : prev - 1));

  const goNext = () =>
    setIndex((prev) => (prev === slides.length - 1 ? 0 : prev + 1));

  return (
    <div className="relative h-[300px] sm:h-[340px] overflow-hidden rounded-2xl border border-white/10 bg-neutral-950">
      <div
        className="flex h-full transition-transform duration-300 ease-out motion-reduce:transition-none"
        style={{ transform: `translate3d(-${index * 100}%, 0, 0)` }}
      >
        {slides.map((src, i) => (
          <div key={src} className="h-full w-full shrink-0 flex items-center justify-center">
            <ImageWithSkeleton
              src={src}
              alt={`${selectedProject.title} screenshot ${i + 1}`}
              width={1000}
              height={800}
              className="h-full w-full object-contain"
            />
          </div>
        ))}
      </div>

      {slides.length > 1 && (
        <>
          <button
            type="button"
            onClick={goPrev}
            aria-label="Previous image"
            className="absolute left-3 top-1/2 flex h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-black/60 text-white transition hover:bg-[#FF5005]"
          >
            ‹
          </button>
          <button
            type="button"
            onClick={goNext}
            aria-label="Next image"
            className="absolute right-3 top-1/2 flex h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-black/60 text-white transition hover:bg-[#FF5005]"
          >
            ›
          </button>

          <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 gap-2 rounded-full bg-black/50 px-3 py-1.5">
            {slides.map((_, i) => (
              <button
                key={i}
                type="button"
                aria-label={`Go to image ${i + 1}`}
                onClick={() => setIndex(i)}
                className={`h-2 w-2 cursor-pointer rounded-full transition ${
                  i === index ? "bg-[#FF5005]" : "bg-white/40 hover:bg-white/70"
                }`}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
};

const ProjectModal = ({ selectedProject, onClose }) => {
  const dialogRef = useRef(null);
  const bodyRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (selectedProject) {
      if (!dialog.open) {
        dialog.showModal();
      }
      if (bodyRef.current) {
        bodyRef.current.scrollTop = 0;
      }
      const prevOverflow = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      return () => {
        document.body.style.overflow = prevOverflow;
      };
    } else if (dialog.open) {
      dialog.close();
    }
  }, [selectedProject]);

  const handleBackdropClick = (e) => {
    const dialog = dialogRef.current;
    if (!dialog || e.target !== dialog) return;
    const rect = dialog.getBoundingClientRect();
    const isOutside =
      e.clientX < rect.left ||
      e.clientX > rect.right ||
      e.clientY < rect.top ||
      e.clientY > rect.bottom;
    if (isOutside) {
      onClose();
    }
  };

  return (
    <dialog
      ref={dialogRef}
      onClick={handleBackdropClick}
      onClose={() => {
        if (selectedProject) onClose();
      }}
      aria-labelledby="project-modal-title"
      className="project-dialog m-auto max-h-[88dvh] w-[min(94vw,72rem)] max-w-none flex-col overflow-hidden rounded-3xl border border-white/10 bg-[#101114] p-0 text-white shadow-[0_24px_80px_rgba(0,0,0,0.75)] open:flex"
    >
      {selectedProject && (
        <>
          {/* Fixed Header */}
          <div className="flex shrink-0 items-start justify-between gap-4 border-b border-white/10 px-6 py-5 sm:px-8">
            <div className="min-w-0">
              <h2
                id="project-modal-title"
                className="text-2xl sm:text-3xl font-bold text-white"
              >
                {selectedProject.title}
              </h2>
              <p className="mt-1 text-sm sm:text-base text-[#FF5005]">
                {selectedProject.subtitle}
              </p>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close project details"
              className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-[#FF5005]"
            >
              <FaTimes />
            </button>
          </div>

          {/* Scrollable Body */}
          <div
            ref={bodyRef}
            className="flex-1 overflow-y-auto overscroll-contain px-6 py-6 sm:px-8"
          >
            {/* Row 1: Image Carousel + Overview & Metadata (balanced heights) */}
            <div className="grid gap-8 lg:grid-cols-12 items-stretch">
              <div className="lg:col-span-6">
                <ProjectImageSwiper selectedProject={selectedProject} />
              </div>

              <div className="lg:col-span-6">
                <ProjectOverview selectedProject={selectedProject} />
              </div>
            </div>

            {/* Row 2: Problem & Solution Case Study */}
            {(selectedProject.problem || selectedProject.solution) && (
              <div className="mt-8 grid gap-6 lg:grid-cols-2">
                {selectedProject.problem && (
                  <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
                    <div className="mb-3 flex items-center gap-2">
                      <span className="h-2 w-2 rounded-full bg-[#FF5005]" />
                      <h3 className="text-lg font-semibold text-white">
                        Problem
                      </h3>
                    </div>
                    <p className="text-sm sm:text-base text-neutral-300 leading-relaxed">
                      {selectedProject.problem}
                    </p>
                  </div>
                )}

                {selectedProject.solution && (
                  <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
                    <div className="mb-3 flex items-center gap-2">
                      <span className="h-2 w-2 rounded-full bg-emerald-400" />
                      <h3 className="text-lg font-semibold text-white">
                        Solution
                      </h3>
                    </div>
                    <p className="text-sm sm:text-base text-neutral-300 leading-relaxed">
                      {selectedProject.solution}
                    </p>
                  </div>
                )}
              </div>
            )}

            {/* Row 3: Key Features & Tech Stack */}
            <div className="mt-6 grid gap-6 lg:grid-cols-2">
              <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
                <h3 className="mb-4 text-lg font-semibold text-white">
                  Key Features
                </h3>

                <ul className="space-y-3">
                  {selectedProject.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-sm sm:text-base text-neutral-300"
                    >
                      <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-[#FF5005]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
                <h3 className="mb-4 text-lg font-semibold text-white">
                  Tech Stack
                </h3>

                <div className="flex flex-wrap gap-2.5">
                  {selectedProject.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-[#FF5005]/40 bg-[#FF5005]/10 px-3.5 py-1.5 text-xs sm:text-sm text-[#FFB26B]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Fixed Footer */}
          <div className="flex shrink-0 flex-col gap-3 border-t border-white/10 bg-[#101114] px-6 py-4 sm:flex-row sm:px-8">
            <a
              href={selectedProject.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="flex flex-1 items-center justify-center gap-3 rounded-xl bg-[#FF5005] px-6 py-3 font-semibold text-white transition hover:bg-[#ff6a2b]"
            >
              <FaExternalLinkAlt />
              Live Demo
            </a>

            <a
              href={selectedProject.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="flex flex-1 items-center justify-center gap-3 rounded-xl border border-white/10 bg-white/10 px-6 py-3 font-semibold text-white transition hover:bg-white/20"
            >
              <FaGithub />
              GitHub Repository
            </a>
          </div>
        </>
      )}
    </dialog>
  );
};

export default ProjectModal;