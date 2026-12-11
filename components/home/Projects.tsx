import BoldSectionLabel from "./BoldSectionLabel";
import ProjectCard from "./ProjectCard";
import { projects } from "@/lib/site";

/** The visual-first work grid — owns #work. Each card is a mini carousel
 *  (up to 3 screens) so people can explore a project's pages in place. */
export default function Projects() {
  return (
    <section id="work" className="mx-auto max-w-[1280px] scroll-mt-16 px-4 py-16 sm:px-6 sm:py-24">
      <BoldSectionLabel index="01" label="Selected work" scrawl="less talk, more proof" rot="-2deg" />

      <div className="grid gap-x-7 gap-y-14 md:grid-cols-2">
        {projects.map((p, i) => (
          <ProjectCard key={p.title} project={p} index={i} />
        ))}
      </div>
    </section>
  );
}
