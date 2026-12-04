import Link from "next/link";
import WebsiteMainLayout from "@/website-components/layout/WebsiteMainLayout";
import { readProjectsFile } from "@/lib/projects";
import { ArrowTopRightIcon } from "@radix-ui/react-icons";
import ProjectVisual from "@/website-components/ProjectVisual";

export const metadata = {
  title: "Projects",
  description: "Recent full-stack case studies and selected client projects by Muhammad Kamran.",
  alternates: { canonical: "https://www.muhammadkamran.dev/projects" },
};

async function Projects() {
  const projects = await readProjectsFile();

  return (
    <WebsiteMainLayout>
      <section className="py-10 relative z-10">
        <div className="max-w-3xl">
          <h1 className="text-4xl font-bold tracking-tight text-slate-900">Projects</h1>
          <p className="mt-3 leading-relaxed text-slate-600">
            Start with the latest case studies, then explore earlier product and client work.
          </p>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {projects.map((project) => (
            <article
              key={project.id}
              className="rounded-xl border border-slate-200 bg-white p-5"
            >
              {project.challenge && <Link href={`/projects/${project.id}`} aria-label={`Read ${project.title} case study`} className="mb-5 block"><ProjectVisual project={project} /></Link>}
              <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <h2><Link
                  href={`/projects/${project.id}`}
                  className="text-2xl font-medium text-slate-800 hover:text-green-700"
                >
                  {project.title}
                </Link></h2>
                {project.url ? (
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-sm text-green-700 hover:text-green-900"
                  >
                    {project.status === "Prototype" ? "Private preview" : "Website"} <ArrowTopRightIcon aria-hidden="true" />
                  </a>
                ) : null}
              </div>
              <p className="mt-3 leading-relaxed text-slate-600">{project.description}</p>
              {project.challenge && <Link href={`/projects/${project.id}`} className="mt-4 inline-flex font-medium text-green-800 underline underline-offset-4">Read case study</Link>}
              {project.role ? (
                <p className="mt-4 text-sm font-medium text-slate-700">
                  {project.role}
                </p>
              ) : null}
              <ul className="mt-4 flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <li
                    key={tag}
                    className="rounded border border-slate-300 px-2 py-1 text-xs text-slate-500"
                  >
                    {tag}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>
    </WebsiteMainLayout>
  );
}

export default Projects;
