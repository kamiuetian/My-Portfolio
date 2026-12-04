export default function Footer() {
  return (
    <div className="flex flex-col justify-between gap-5 pb-8 text-sm text-slate-600 md:flex-row">
      <p>© {new Date().getFullYear()} Muhammad Kamran</p>
      <nav aria-label="Social and CV links" className="flex flex-wrap gap-x-6 gap-y-3">
        <a className="hover:text-green-800 underline underline-offset-4" href="https://github.com/kamiuetian" target="_blank" rel="noopener noreferrer">GitHub</a>
        <a className="hover:text-green-800 underline underline-offset-4" href="https://www.linkedin.com/in/muhammad-kamran-257b4/" target="_blank" rel="noopener noreferrer">LinkedIn</a>
        <a className="hover:text-green-800 underline underline-offset-4" href="https://kamiuetian.github.io/">Online CV</a>
        <a className="hover:text-green-800 underline underline-offset-4" href="mailto:m.kamran@cuiatk.edu.pk">Email</a>
      </nav>
    </div>
  );
}
