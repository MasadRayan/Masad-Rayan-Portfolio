"use client";

import React, { useState } from "react";
import Image from "next/image";
import { FaExternalLinkAlt, FaGithub } from "react-icons/fa";
import projects from "@/data/projects.json";
import ProjectModal from "./Projectmodal";

const ProjectSection = () => {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <section id="projects" className="cv-auto mb-10 mt-0 md:mt-20">
      <h1 className="text-center mt-30 md:mt-10 mb-6">
        <span className="text-5xl md:text-5xl font-bold bg-linear-to-r from-[#FF5005] via-[#FF5005] to-[#F7C948] bg-clip-text text-transparent">
          Projects
        </span>
      </h1>

      <ProjectModal
        selectedProject={selectedProject}
        onClose={() => setSelectedProject(null)}
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6 p-6">
        {projects.map((project) => (
          <article
            key={project.id}
            className={`${project.span} group flex h-full flex-col rounded-xl border border-white/15 bg-neutral-950/90 p-6 transition-[transform,border-color,box-shadow] duration-200 ease-out hover:-translate-y-1 hover:border-white/30 hover:shadow-2xl hover:shadow-black/50`}
          >
            <h2 className="text-xl font-bold text-white">
              {project.title} –{" "}
              <span className="text-[#FF5005]">{project.subtitle}</span>
            </h2>

            <div className="mt-4 h-60 w-full overflow-hidden rounded-xl border border-white/10 bg-neutral-900">
              <Image
                src={project.image}
                width={640}
                height={1800}
                alt={`${project.title} preview`}
                loading="lazy"
                decoding="async"
                className="block h-auto w-full object-cover object-top transition-transform duration-3000 ease-linear group-hover:-translate-y-[calc(100%-240px)] group-hover:will-change-transform motion-reduce:transition-none motion-reduce:group-hover:translate-y-0"
              />
            </div>

            <p className="mt-5 flex-1 text-sm text-neutral-300">
              {project.description}
            </p>

            <div className="mt-5 flex flex-wrap gap-2">
              {project.tags.slice(0, 5).map((tag) => (
                <span
                  key={tag}
                  className="rounded-full bg-white/10 px-3 py-1 text-xs text-neutral-300"
                >
                  {tag}
                </span>
              ))}
              {project.tags.length > 5 && (
                <span className="rounded-full bg-white/10 px-3 py-1 text-xs text-neutral-300">
                  +{project.tags.length - 5} more
                </span>
              )}
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-start gap-2">
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 rounded-lg bg-[#ff0033] px-4 py-2 text-sm font-medium text-white transition-opacity hover:opacity-90"
              >
                <FaExternalLinkAlt /> Live Demo
              </a>
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 rounded-lg bg-neutral-800 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-neutral-700"
              >
                <FaGithub /> GitHub
              </a>
              <button
                type="button"
                onClick={() => setSelectedProject(project)}
                className="flex cursor-pointer items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-blue-500"
              >
                Details
              </button>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};

export default ProjectSection;