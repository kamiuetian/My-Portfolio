const skills = [
  ["Web applications", "React, Next.js, TypeScript and accessible, responsive interfaces."],
  ["Backend & data", "Node.js, Fastify, PHP, Laravel, PostgreSQL and background workers."],
  ["Product integrations", "AI APIs, document processing, streaming audio and Android integration."],
  ["Delivery & quality", "Git, Docker, deployment, automated checks and production troubleshooting."],
];

export default function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-heading" className="border-t border-slate-200 py-14">
      <h2 id="skills-heading" className="text-3xl font-semibold tracking-tight text-slate-900">What I bring to a product team.</h2>
      <dl className="mt-8 grid gap-x-12 gap-y-7 md:grid-cols-2">
        {skills.map(([title, detail]) => <div key={title}><dt className="text-lg font-semibold text-slate-900">{title}</dt><dd className="mt-2 leading-relaxed text-slate-600">{detail}</dd></div>)}
      </dl>
    </section>
  );
}
