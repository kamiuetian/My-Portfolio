import Image from "next/image";
import Link from "next/link";
import Profile from "@/public/images/profile.png";
import { ArrowTopRightIcon } from "@radix-ui/react-icons";

export default function Banner() {
  return (
    <section id="home" aria-labelledby="intro-heading" className="grid items-center gap-8 pb-14 pt-8 md:grid-cols-[1.65fr_1fr] md:gap-12 md:py-16">
      <div>
        <h1 id="intro-heading" className="text-4xl font-bold leading-tight tracking-tight text-slate-900 md:text-5xl">Full-stack engineering.<br /><span className="text-green-700">From idea to production.</span></h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-600">I’m Muhammad Kamran. I build web applications, backend services and integrations, with recent work in procurement software, AI sports radio and web-to-Android prototypes.</p>
        <p className="mt-4 text-sm text-slate-600">7+ years in web & mobile development · Based in Pakistan · Working with remote teams</p>
        <div className="mt-8 flex flex-wrap items-center gap-4">
          <Link href="/#portfolio" className="inline-flex min-h-11 items-center gap-2 rounded-md bg-green-700 px-5 py-3 font-medium text-white transition-colors hover:bg-green-800">Explore recent work <ArrowTopRightIcon aria-hidden="true" /></Link>
          <a href="/MUHAMMAD_KAMRAN_Resume.pdf" download className="inline-flex min-h-11 items-center rounded-md border border-green-700 px-5 py-3 font-medium text-green-800 hover:bg-green-50">Download CV</a>
        </div>
        <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3 text-sm font-medium text-slate-700">
          <a href="mailto:m.kamran@cuiatk.edu.pk" className="underline underline-offset-4 hover:text-green-800">Email me</a>
          <a href="https://github.com/kamiuetian" target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 hover:text-green-800">GitHub</a>
          <a href="https://www.linkedin.com/in/muhammad-kamran-257b4/" target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 hover:text-green-800">LinkedIn</a>
        </div>
      </div>
      <Image src={Profile} alt="Muhammad Kamran" priority sizes="(max-width: 767px) 240px, 320px" className="mx-auto h-auto w-60 max-w-full md:w-80" />
    </section>
  );
}
