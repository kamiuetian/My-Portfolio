import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowTopRightIcon } from "@radix-ui/react-icons";
import WebsiteMainLayout from "@/website-components/layout/WebsiteMainLayout";
import Paragraph from "@/website-components/ui/Paragraph";
import { findProjectById, readProjectsFile } from "@/lib/projects";
import ProjectVisual from "@/website-components/ProjectVisual";

interface ProjectProps {
  params: {
    slug: string;
  };
}

export async function generateStaticParams() {
  const projects = await readProjectsFile();

  return projects.map((project) => ({
    slug: project.id,
  }));
}

export async function generateMetadata({ params }: ProjectProps) {
  const projects = await readProjectsFile();
  const project = findProjectById(projects, params.slug);

  if (!project) {
    return {};
  }

  return {
    title: project.title,
    description: project.description,
    alternates: { canonical: `https://www.muhammadkamran.dev/projects/${project.id}` },
    openGraph: { title: `${project.title} | Muhammad Kamran`, description: project.description, url: `https://www.muhammadkamran.dev/projects/${project.id}` },
  };
}

async function Project({ params }: ProjectProps) {
  const projects = await readProjectsFile();
  const project = findProjectById(projects, params.slug);

  if (!project) {
    notFound();
  }

  return (
    <WebsiteMainLayout>
      <section className="pt-4 pb-12 relative z-10">
        <Link href="/projects" className="mb-8 inline-flex text-sm font-medium text-green-800 underline underline-offset-4">Back to all projects</Link>
        <ul className="mb-4 flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <li
              className="rounded border border-slate-300 px-2 py-1 text-xs text-slate-600"
              key={tag}
            >
              {tag}
            </li>
          ))}
        </ul>

        <div className="grid gap-8 lg:grid-cols-[1fr_360px] lg:items-start">
          <div>
            <h1 className="mb-4 text-4xl font-bold tracking-tight text-slate-900 md:text-5xl">{project.title}</h1>
            <Paragraph content={project.description} />

            <div className="mt-6">
              <ProjectVisual project={project} />
              {project.screenshot_caption && <p className="mt-3 text-sm leading-relaxed text-slate-600">{project.screenshot_caption}</p>}
            </div>
          </div>

          <aside className="rounded-xl border border-slate-200 bg-white p-6">
            {project.role ? (
              <div>
                <h2 className="text-sm font-semibold text-slate-600">
                  Role
                </h2>
                <p className="mt-2 text-slate-700">{project.role}</p>
              </div>
            ) : null}

            {project.period ? (
              <div className="mt-5">
                <h2 className="text-sm font-semibold text-slate-600">
                  Period
                </h2>
                <p className="mt-2 text-slate-700">{project.period}</p>
              </div>
            ) : null}

            {project.stack?.length ? (
              <div className="mt-5">
                <h2 className="text-sm font-semibold text-slate-600">
                  Stack
                </h2>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {project.stack.map((item) => (
                    <li
                      key={item}
                      className="rounded bg-slate-100 px-2 py-1 text-xs text-slate-600"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}

            {project.url ? (
              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-md bg-green-700 px-4 py-3 text-sm font-medium text-white transition-colors hover:bg-green-800"
              >
                {project.status === "Prototype" ? "Private project website" : "Visit project website"} <ArrowTopRightIcon aria-hidden="true" />
              </a>
            ) : null}
            {project.demo_url && <a href={project.demo_url} target="_blank" rel="noopener noreferrer" className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-md border border-green-700 px-4 py-3 text-sm font-medium text-green-800 hover:bg-green-50">Open public prototype <ArrowTopRightIcon aria-hidden="true" /></a>}
            {project.repo_url && <a href={project.repo_url} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex text-sm font-medium text-green-800 underline underline-offset-4">View source code</a>}
            {project.accessNote && <p className="mt-5 text-sm leading-relaxed text-slate-600">{project.accessNote}</p>}
          </aside>
        </div>

        {project.challenge && (
          <div className="mt-12 max-w-3xl space-y-9">
            <section><h2 className="text-2xl font-semibold text-slate-900">The problem</h2><p className="mt-3 leading-relaxed text-slate-600">{project.challenge}</p></section>
            <section><h2 className="text-2xl font-semibold text-slate-900">My contribution</h2><p className="mt-3 leading-relaxed text-slate-600">{project.contribution}</p></section>
            <section><h2 className="text-2xl font-semibold text-slate-900">Engineering decisions</h2><ul className="mt-4 list-disc space-y-4 pl-5 leading-relaxed text-slate-600">{project.decisions?.map(decision => <li key={decision}>{decision}</li>)}</ul></section>
            <section><h2 className="text-2xl font-semibold text-slate-900">Delivery & verification</h2><p className="mt-3 leading-relaxed text-slate-600">{project.outcome}</p></section>
            <p className="border-t border-slate-200 pt-6 text-slate-600">Want to discuss the implementation? <Link href="/#contact" className="font-medium text-green-800 underline underline-offset-4">Get in touch.</Link></p>
          </div>
        )}

        {project.highlights?.length ? (
          <section className="mt-10">
            <h2 className="text-2xl font-semibold text-slate-800">
              What this project shows
            </h2>
            <div className="mt-4 grid gap-3 md:grid-cols-3">
              {project.highlights.map((highlight) => (
                <div
                  key={highlight}
                  className="rounded-lg border border-slate-200 bg-white p-4 text-slate-600 shadow-sm"
                >
                  {highlight}
                </div>
              ))}
            </div>
          </section>
        ) : null}
      </section>
    </WebsiteMainLayout>
  );
}

export default Project;
