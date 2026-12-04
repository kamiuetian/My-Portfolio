export default function ContactInfo() {
  return (
    <div className="flex flex-col justify-between gap-5 py-6 text-sm text-slate-600 sm:flex-row">
      <p>Pakistan · UTC+5 · Remote collaboration</p>
      <p>Prefer a call? <a href="mailto:m.kamran@cuiatk.edu.pk?subject=Arrange%20a%20conversation" className="font-medium text-green-800 underline underline-offset-4">Email to arrange a time.</a></p>
    </div>
  );
}
