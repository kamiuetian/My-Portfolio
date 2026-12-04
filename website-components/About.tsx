import Link from "next/link";

export default function About() {
  return (
    <section id="about" aria-labelledby="about-heading" className="border-t border-slate-200 py-16">
      <div className="grid gap-10 md:grid-cols-[0.85fr_1.15fr]">
        <div>
          <h2 id="about-heading" className="text-3xl font-semibold tracking-tight text-slate-900">Experience behind the work.</h2>
          <p className="mt-5 leading-relaxed text-slate-600">I’m Muhammad Kamran, a full-stack developer based in Pakistan. I work with remote product teams across frontend, backend, integrations and deployment.</p>
          <p className="mt-4 leading-relaxed text-slate-600">Alongside product development, I teach at COMSATS University Islamabad, Attock. My PhD research explores large language models and reinforcement learning for personalized recommender systems.</p>
          <a className="mt-6 inline-flex font-medium text-green-800 underline underline-offset-4" href="/MUHAMMAD_KAMRAN_Resume.pdf" download>Download my CV</a>
          <p className="mt-5 text-sm text-slate-600">Pakistan · UTC+5 · Remote collaboration</p>
        </div>
        <div className="space-y-7">
          <article>
            <h3 className="text-lg font-semibold text-slate-900">Web Developer · Ranzo Tech LLC</h3>
            <p className="mt-1 text-sm text-slate-600">Jun 2025 – Present · Remote, USA</p>
            <p className="mt-3 leading-relaxed text-slate-600">Product development across web applications, AI integrations and deployment. Recent work includes FedWin, Benchwarmer FM and RoadEcho.</p>
          </article>
          <article className="border-t border-slate-200 pt-6">
            <h3 className="text-lg font-semibold text-slate-900">Web Developer · MyIslam.org</h3>
            <p className="mt-1 text-sm text-slate-600">Jun 2018 – May 2025 · Remote, Canada</p>
            <p className="mt-3 leading-relaxed text-slate-600">Long-running web, mobile and backend work across React, Node.js, React Native, Python and Laravel.</p>
          </article>
          <article className="border-t border-slate-200 pt-6">
            <h3 className="text-lg font-semibold text-slate-900">Lecturer · COMSATS University Islamabad</h3>
            <p className="mt-1 text-sm text-slate-600">Mar 2016 – Present · Attock</p>
            <p className="mt-3 leading-relaxed text-slate-600">Teaching web and mobile development, software quality assurance and scripting; supervising final-year software projects.</p>
          </article>
          <p className="border-t border-slate-200 pt-6 text-sm leading-relaxed text-slate-600">PhD Computer Science, in progress · MS Software Engineering, UET Taxila · BS Software Engineering, UET Taxila. <Link href="https://kamiuetian.github.io/" className="font-medium text-green-800 underline underline-offset-4">Full CV online</Link></p>
        </div>
      </div>
    </section>
  );
}
