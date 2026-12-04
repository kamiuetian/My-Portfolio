import type { ProjectRecord } from "@/lib/projects";
import Image from "next/image";

const themes = [
  {
    frame: "border-green-200 bg-green-50",
    panel: "bg-white",
    accent: "bg-green-600",
    text: "text-green-800",
  },
  {
    frame: "border-sky-200 bg-sky-50",
    panel: "bg-white",
    accent: "bg-sky-600",
    text: "text-sky-800",
  },
  {
    frame: "border-amber-200 bg-amber-50",
    panel: "bg-white",
    accent: "bg-amber-500",
    text: "text-amber-800",
  },
  {
    frame: "border-rose-200 bg-rose-50",
    panel: "bg-white",
    accent: "bg-rose-500",
    text: "text-rose-800",
  },
];

function getTheme(project: ProjectRecord) {
  const value = project.id
    .split("")
    .reduce((total, character) => total + character.charCodeAt(0), 0);

  return themes[value % themes.length];
}

function getHost(url?: string) {
  if (!url) {
    return "Portfolio project";
  }

  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return url.replace(/^https?:\/\//, "").replace(/^www\./, "");
  }
}

function ProjectVisual({ project }: { project: ProjectRecord }) {
  if (project.cover_url?.startsWith("/images/projects/")) {
    return (
      <div className="relative aspect-[16/10] overflow-hidden rounded-xl bg-slate-100">
        <Image src={project.cover_url} alt={project.screenshot_alt || `${project.title} website interface`} fill sizes="(max-width: 767px) calc(100vw - 48px), (max-width: 1023px) 50vw, 720px" className="object-contain" />
      </div>
    );
  }
  const theme = getTheme(project);
  const stack = project.stack?.slice(0, 3) || project.tags.slice(0, 3);

  return (
    <div
      className={`relative aspect-[16/10] overflow-hidden rounded-lg border ${theme.frame}`}
    >
      <div className="absolute inset-x-0 top-0 grid grid-cols-6 gap-2 p-4">
        {Array.from({ length: 12 }).map((_, index) => (
          <span
            key={index}
            className={`h-1.5 rounded-sm ${
              index % 3 === 0 ? theme.accent : "bg-white"
            }`}
          />
        ))}
      </div>
      <div className="absolute inset-x-5 bottom-5 top-12 grid grid-rows-[1fr_auto] rounded-lg border border-white/80 bg-white/90 p-5 shadow-sm">
        <div>
          <p className={`text-xs font-semibold uppercase tracking-wide ${theme.text}`}>
            {project.tags[0]}
          </p>
          <p className="mt-2 text-2xl font-semibold leading-tight text-slate-800">
            {project.title}
          </p>
          <p className="mt-2 text-sm text-slate-500">{getHost(project.url)}</p>
        </div>
        <div className="mt-4 flex flex-wrap gap-2">
          {stack.map((item) => (
            <span
              key={item}
              className="rounded border border-slate-200 bg-white px-2 py-1 text-xs text-slate-500"
            >
              {item}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

export default ProjectVisual;
