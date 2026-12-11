"use client";

import { useState } from "react";
import Image from "next/image";
import Reveal from "../Reveal";
import { Parallax } from "../motion/Motion";
import type { Project } from "@/lib/site";

/**
 * Project card: up to two screens. The image is a link that opens the project;
 * hovering swaps to the second screen (a quick peek). Simple and reliable.
 */
export default function ProjectCard({ project, index }: { project: Project; index: number }) {
  const imgs = (project.images ?? []).slice(0, 2);
  const [hovered, setHovered] = useState(false);
  const primary = project.href ?? project.repo;
  const shown = imgs.length > 1 && hovered ? 1 : 0;

  return (
    <Reveal as="article" className="group relative" delay={(index % 2) * 80}>
      <span
        className="tape hidden h-6 w-24 sm:block"
        style={{
          top: "-0.6rem",
          left: index % 2 ? "auto" : "1.5rem",
          right: index % 2 ? "1.5rem" : "auto",
          transform: `rotate(${index % 2 ? 8 : -7}deg)`,
        }}
        aria-hidden="true"
      />

      <a
        href={primary}
        target="_blank"
        rel="noopener noreferrer"
        onPointerEnter={() => setHovered(true)}
        onPointerLeave={() => setHovered(false)}
        aria-label={`${project.title} — open ${project.href ? "live site" : "source"}`}
        className="relative block aspect-[16/10] overflow-hidden border-2 border-fg/15 bg-surface shadow-[6px_6px_0_rgba(0,0,0,0.5)] transition-[border-color,transform] duration-200 group-hover:-translate-y-1 group-hover:border-signal"
      >
        <Parallax amount={8} className="absolute inset-[-6%_0] wipe">
          {imgs.map((src, i) => (
            <Image
              key={src}
              src={src}
              alt={i === shown ? `${project.title} — screen ${i + 1}` : ""}
              fill
              sizes="(min-width:768px) 600px, 100vw"
              priority={i === 0}
              className={`object-cover object-top transition-opacity duration-500 ${i === shown ? "opacity-100" : "opacity-0"}`}
            />
          ))}
        </Parallax>

        <span className="sticker absolute left-3 top-3 z-10 px-2 py-1 font-mono text-[0.6rem] uppercase tracking-[0.12em]">
          {project.status}
        </span>
      </a>

      <div className="mt-5 flex items-start justify-between gap-4">
        <h3 className="display text-3xl sm:text-4xl">{project.title}</h3>
        <div className="flex shrink-0 gap-4 pt-2 font-mono text-[0.72rem] uppercase tracking-[0.1em]">
          {project.href && (
            <a href={project.href} target="_blank" rel="noopener noreferrer" className="text-signal hover:text-fg">Live ↗</a>
          )}
          {project.repo && (
            <a href={project.repo} target="_blank" rel="noopener noreferrer" className="text-muted hover:text-fg">Code ↗</a>
          )}
        </div>
      </div>
      <p className="label mt-3">{project.tags.slice(0, 4).join(" · ")}</p>
    </Reveal>
  );
}
