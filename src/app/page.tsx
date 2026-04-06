export default function Home() {
  return (
    <div className="min-h-screen bg-slate-100 px-6 py-16 text-slate-900">
      <main className="mx-auto w-full max-w-2xl rounded-2xl bg-white p-8 shadow-md sm:p-10">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
          AEGIS
        </p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
          PRD XLSX Export
        </h1>
        <p className="mt-4 text-base leading-7 text-slate-600">
          Download a generated workbook for the AEGIS product requirements.
          The export includes overview, tech stack, feature, milestone, and
          action-domain sheets.
        </p>
        <div className="mt-8">
          <a
            className="inline-flex items-center rounded-lg bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-700"
            href="/api/export-prd"
          >
            Download aegis-prd.xlsx
          </a>
        </div>
      </main>
    </div>
  );
}
