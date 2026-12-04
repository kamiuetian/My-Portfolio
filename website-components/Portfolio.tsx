import Link from "next/link";
import { ArrowTopRightIcon } from "@radix-ui/react-icons";
import type { ProjectRecord } from "@/lib/projects";
import ProjectVisual from "./ProjectVisual";

export default function Portfolio({ projects }: { projects: ProjectRecord[] }) {
  return (
    <section id="portfolio" aria-labelledby="work-heading" className="border-t border-slate-200 py-14">
      <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
        <div>
          <h2 id="work-heading" className="text-3xl font-semibold tracking-tight text-slate-900">Recent work, in detail.</h2>
          <p className="mt-3 max-w-2xl leading-relaxed text-slate-600">The products, the engineering behind them, and my contribution. Start with the three latest projects.</p>
        </div>
        <Link href="/projects" className="inline-flex shrink-0 items-center gap-2 font-medium text-green-800 underline underline-offset-4">All projects <ArrowTopRightIcon aria-hidden="true" /></Link>
      </div>
      <div className="mt-9 grid gap-x-7 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
        {projects.map(project => (
          <article key={project.id} className="flex min-w-0 flex-col">
            <Link href={`/projects/${project.id}`} aria-label={`Read ${project.title} case study`} className="block overflow-hidden rounded-xl">
              <ProjectVisual project={project} />
            </Link>
            <h3 className="mt-5 text-xl font-semibold text-slate-900"><Link href={`/projects/${project.id}`} className="hover:text-green-800">{project.title}</Link></h3>
            <p className="mt-2 text-sm font-medium text-green-800">{project.role}{project.status ? ` · ${project.status}` : ""}</p>
            <p className="mt-3 leading-relaxed text-slate-600">{project.description}</p>
            <p className="mb-5 mt-4 text-sm leading-relaxed text-slate-600">{project.stack?.slice(0, 4).join(" · ")}</p>
            <Link href={`/projects/${project.id}`} className="mt-auto inline-flex items-center gap-2 font-medium text-green-800 underline underline-offset-4">{project.challenge ? "Read case study" : "Explore project"}<ArrowTopRightIcon aria-hidden="true" /></Link>
          </article>
        ))}
      </div>
    </section>
  );
}
