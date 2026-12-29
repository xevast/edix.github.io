const tools = [
  {
    name: "Edit PDF",
    description: "A focused workspace for text, images, annotations, and signatures.",
    label: "In development",
  },
  {
    name: "Organize pages",
    description: "Merge, split, reorder, rotate, and manage document pages.",
    label: "Planned",
  },
  {
    name: "Convert files",
    description: "Move between PDF, office documents, and image formats.",
    label: "Planned",
  },
  {
    name: "OCR documents",
    description: "Make scanned pages searchable and easier to work with.",
    label: "Planned",
  },
  {
    name: "Study smarter",
    description: "Turn class materials into notes, quizzes, and flashcards.",
    label: "Planned",
  },
  {
    name: "India-ready tools",
    description: "Prepare forms, photos, and documents for common local requirements.",
    label: "Planned",
  },
];

const principles = [
  {
    number: "01",
    title: "Work in your browser",
    description:
      "A responsive website for desktop and mobile browsers, with no native app installation required.",
  },
  {
    number: "02",
    title: "Know what is available",
    description:
      "Tools will be clearly marked as they ship. No pretend upload flow or inactive editing controls.",
  },
  {
    number: "03",
    title: "Keep documents private",
    description:
      "Private storage and safe processing are design requirements. Document processing is not enabled yet.",
  },
];

export default function Home() {
  return (
    <main>
      <header className="border-b border-slate-200 bg-white/90 dark:border-slate-800 dark:bg-slate-950/90">
        <div className="mx-auto flex min-h-18 max-w-7xl items-center justify-between gap-6 px-5 sm:px-8">
          <a
            aria-label="EDIX PDF home"
            className="flex items-center gap-2.5 font-semibold tracking-tight text-slate-950 dark:text-white"
            href="#home"
          >
            <span className="grid size-9 place-items-center rounded-xl bg-indigo-600 text-sm font-bold text-white">
              E
            </span>
            <span className="text-lg">EDIX <span className="text-indigo-600">PDF</span></span>
          </a>
          <nav aria-label="Main navigation" className="hidden items-center gap-8 text-sm font-medium text-slate-600 dark:text-slate-300 md:flex">
            <a className="transition hover:text-indigo-600" href="#tools">Tools</a>
            <a className="transition hover:text-indigo-600" href="#why-edix">Why EDIX</a>
            <a className="transition hover:text-indigo-600" href="#security">Privacy</a>
            <a className="transition hover:text-indigo-600" href="#pricing">Pricing</a>
            <a className="transition hover:text-indigo-600" href="#faq">FAQ</a>
          </nav>
          <a
            className="rounded-full bg-slate-950 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-700 dark:bg-white dark:text-slate-950 dark:hover:bg-indigo-200"
            href="#tools"
          >
            Explore tools <span aria-hidden="true">→</span>
          </a>
        </div>
      </header>

      <section
        aria-labelledby="hero-title"
        className="relative isolate overflow-hidden bg-slate-50 dark:bg-slate-950"
        id="home"
      >
        <div aria-hidden="true" className="pointer-events-none absolute -right-32 -top-40 size-120 rounded-full bg-indigo-200/50 blur-3xl dark:bg-indigo-900/30" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 py-20 sm:px-8 sm:py-28 lg:grid-cols-[1.05fr_0.95fr] lg:gap-20">
          <div>
            <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-white px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-indigo-700 dark:border-indigo-900 dark:bg-slate-900 dark:text-indigo-300">
              <span aria-hidden="true" className="size-1.5 rounded-full bg-indigo-500" />
              A clearer way to work with PDFs
            </p>
            <h1
              className="max-w-3xl text-5xl font-semibold leading-[1.04] tracking-[-0.055em] text-slate-950 sm:text-6xl lg:text-7xl dark:text-white"
              id="hero-title"
            >
              Make every{" "}
              <br />
              document <span className="text-indigo-600">work harder.</span>
            </h1>
            <p className="mt-7 max-w-xl text-lg leading-8 text-slate-600 dark:text-slate-300">
              EDIX PDF is a browser-based document website in active development.
              Editing, organizing, and smarter document tools are being built in
              carefully tested stages.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a
                className="rounded-full bg-indigo-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-indigo-600/20 transition hover:-translate-y-0.5 hover:bg-indigo-700"
                href="#tools"
              >
                See the tool roadmap <span aria-hidden="true">→</span>
              </a>
              <a
                className="rounded-full px-5 py-3.5 text-sm font-semibold text-slate-700 transition hover:bg-white dark:text-slate-200 dark:hover:bg-slate-900"
                href="#why-edix"
              >
                What we’re building
              </a>
            </div>
            <p className="mt-7 text-sm text-slate-500 dark:text-slate-400">
              Website only · Works toward desktop and mobile browsers · No native app
            </p>
          </div>

          <div
            aria-label="Illustration of the planned PDF workspace"
            className="relative mx-auto w-full max-w-xl"
            role="img"
          >
            <div aria-hidden="true" className="absolute -left-5 top-12 h-48 w-48 rounded-full border border-indigo-200 dark:border-indigo-900" />
            <div className="relative rounded-3xl border border-slate-200 bg-white p-3 shadow-2xl shadow-slate-900/10 dark:border-slate-800 dark:bg-slate-900">
              <div className="flex items-center justify-between border-b border-slate-100 px-4 py-3 dark:border-slate-800">
                <div className="flex items-center gap-2">
                  <span className="size-2 rounded-full bg-rose-400" />
                  <span className="size-2 rounded-full bg-amber-400" />
                  <span className="size-2 rounded-full bg-emerald-400" />
                </div>
                <span className="text-xs font-medium text-slate-400">EDIX workspace preview</span>
                <span aria-hidden="true" className="text-slate-400">•••</span>
              </div>
              <div className="grid min-h-76 grid-cols-[68px_1fr] gap-4 p-4 sm:grid-cols-[84px_1fr] sm:p-6">
                <div aria-hidden="true" className="space-y-3">
                  <div className="h-20 rounded-lg border border-indigo-200 bg-indigo-50 dark:border-indigo-900 dark:bg-indigo-950/50" />
                  <div className="h-20 rounded-lg border border-slate-200 bg-slate-50 dark:border-slate-700 dark:bg-slate-800" />
                  <div className="h-20 rounded-lg border border-slate-200 bg-slate-50 dark:border-slate-700 dark:bg-slate-800" />
                </div>
                <div className="rounded-xl border border-slate-200 bg-[#fffefa] p-5 dark:border-slate-700 dark:bg-slate-800 sm:p-8">
                  <div className="mb-6 h-2.5 w-2/5 rounded bg-indigo-200 dark:bg-indigo-800" />
                  <div className="mb-3 h-2 w-full rounded bg-slate-200 dark:bg-slate-600" />
                  <div className="mb-3 h-2 w-11/12 rounded bg-slate-200 dark:bg-slate-600" />
                  <div className="mb-3 h-2 w-4/5 rounded bg-slate-200 dark:bg-slate-600" />
                  <div className="my-7 rounded-lg border border-indigo-200 bg-indigo-50/70 p-4 dark:border-indigo-900 dark:bg-indigo-950/40">
                    <div className="mb-3 h-2 w-1/3 rounded bg-indigo-300 dark:bg-indigo-700" />
                    <div className="h-2 w-4/5 rounded bg-indigo-200 dark:bg-indigo-800" />
                  </div>
                  <div className="mb-3 h-2 w-full rounded bg-slate-200 dark:bg-slate-600" />
                  <div className="mb-3 h-2 w-10/12 rounded bg-slate-200 dark:bg-slate-600" />
                  <div className="h-2 w-3/4 rounded bg-slate-200 dark:bg-slate-600" />
                </div>
              </div>
              <div className="flex items-center justify-between rounded-b-2xl bg-slate-50 px-5 py-3 text-xs text-slate-500 dark:bg-slate-800 dark:text-slate-400">
                <span>Workspace concept</span>
                <span>Editing is not available yet</span>
              </div>
            </div>
            <div className="absolute -bottom-5 -right-2 rounded-2xl border border-slate-200 bg-white px-4 py-3 shadow-xl dark:border-slate-700 dark:bg-slate-900 sm:-right-6">
              <p className="text-xs font-semibold text-slate-900 dark:text-white">Built for the browser</p>
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">No install needed</p>
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="tools-title" className="bg-white py-20 dark:bg-slate-900" id="tools">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.14em] text-indigo-600">The toolkit</p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl dark:text-white" id="tools-title">
                The right tool for the document in front of you.
              </h2>
            </div>
            <p className="max-w-md text-sm leading-6 text-slate-500 dark:text-slate-400">
              These capabilities are on the roadmap. The status on each card is
              intentional: tools will be linked when they are actually usable.
            </p>
          </div>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {tools.map((tool, index) => (
              <article
                className="group rounded-2xl border border-slate-200 bg-white p-6 transition hover:-translate-y-1 hover:border-indigo-200 hover:shadow-xl hover:shadow-slate-900/5 dark:border-slate-800 dark:bg-slate-950 dark:hover:border-indigo-900"
                key={tool.name}
              >
                <div className="flex items-start justify-between gap-4">
                  <span className="grid size-11 place-items-center rounded-xl bg-indigo-50 text-sm font-semibold text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="rounded-full bg-slate-100 px-2.5 py-1 text-[11px] font-semibold text-slate-500 dark:bg-slate-800 dark:text-slate-400">
                    {tool.label}
                  </span>
                </div>
                <h3 className="mt-5 text-lg font-semibold text-slate-950 dark:text-white">{tool.name}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-400">{tool.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="why-title" className="bg-slate-50 py-20 dark:bg-slate-950" id="why-edix">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-[0.14em] text-indigo-600">A better document routine</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl dark:text-white" id="why-title">
              Useful by design. Honest about what’s ready.
            </h2>
          </div>
          <div className="mt-10 grid gap-8 border-t border-slate-200 pt-8 dark:border-slate-800 md:grid-cols-3">
            {principles.map((principle) => (
              <article key={principle.number}>
                <p className="font-mono text-sm text-indigo-600">{principle.number}</p>
                <h3 className="mt-4 text-lg font-semibold text-slate-950 dark:text-white">{principle.title}</h3>
                <p className="mt-2 max-w-sm text-sm leading-6 text-slate-600 dark:text-slate-400">{principle.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="security-title" className="bg-indigo-700 py-16 text-white dark:bg-indigo-950" id="security">
        <div className="mx-auto grid max-w-7xl gap-8 px-5 sm:px-8 md:grid-cols-[1fr_auto] md:items-center">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.14em] text-indigo-200">Privacy first</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl" id="security-title">
              Your documents deserve more than a promise.
            </h2>
            <p className="mt-4 max-w-2xl text-sm leading-7 text-indigo-100">
              Private storage, access controls, and safe processing are part of
              the build—not marketing claims. Upload and document processing are
              not available in this preview.
            </p>
          </div>
          <a className="w-fit rounded-full bg-white px-5 py-3 text-sm font-semibold text-indigo-800 transition hover:bg-indigo-100" href="#faq">
            Read the FAQ <span aria-hidden="true">→</span>
          </a>
        </div>
      </section>

      <section aria-labelledby="pricing-title" className="bg-white py-20 dark:bg-slate-900" id="pricing">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.14em] text-indigo-600">Simple when it’s ready</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl dark:text-white" id="pricing-title">
              Plans built around real work.
            </h2>
            <p className="mt-4 text-sm leading-6 text-slate-600 dark:text-slate-400">
              Free, Pro, Premium, Student, Business, and Enterprise options are planned. No plan is available for purchase yet, and no prices are being advertised.
            </p>
          </div>
          <div className="mx-auto mt-8 flex max-w-3xl flex-wrap justify-center gap-2">
            {["Free", "Pro", "Premium", "Student", "Business", "Enterprise"].map((plan) => (
              <span
                className="rounded-full border border-slate-200 bg-slate-50 px-4 py-2 text-sm font-medium text-slate-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
                key={plan}
              >
                {plan} · planned
              </span>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="faq-title" className="bg-white py-20 dark:bg-slate-900" id="faq">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-8 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.14em] text-indigo-600">FAQ</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-950 dark:text-white" id="faq-title">A few things to know.</h2>
          </div>
          <div className="divide-y divide-slate-200 dark:divide-slate-800">
            <details className="group py-5" open>
              <summary className="flex cursor-pointer list-none items-center justify-between gap-5 font-semibold text-slate-900 dark:text-white">
                Can I edit or upload a PDF right now?
                <span aria-hidden="true" className="text-indigo-600 transition group-open:rotate-45">+</span>
              </summary>
              <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-600 dark:text-slate-400">
                Not yet. This is the public website foundation; PDF upload and processing are not enabled.
              </p>
            </details>
            <details className="group py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-5 font-semibold text-slate-900 dark:text-white">
                Is EDIX PDF a mobile application?
                <span aria-hidden="true" className="text-indigo-600 transition group-open:rotate-45">+</span>
              </summary>
              <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-600 dark:text-slate-400">
                No. The current target is a website for modern desktop and mobile browsers. Native Android and iOS apps are out of scope.
              </p>
            </details>
            <details className="group py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-5 font-semibold text-slate-900 dark:text-white">
                When will plans and pricing be available?
                <span aria-hidden="true" className="text-indigo-600 transition group-open:rotate-45">+</span>
              </summary>
              <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-600 dark:text-slate-400">
                Pricing is not launched. Plans and usage limits will be configurable before subscriptions are introduced.
              </p>
            </details>
          </div>
        </div>
      </section>

      <footer className="border-t border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-950">
        <div className="mx-auto flex max-w-7xl flex-col gap-5 px-5 py-8 text-sm text-slate-500 sm:flex-row sm:items-center sm:justify-between sm:px-8 dark:text-slate-400">
          <p className="font-semibold text-slate-900 dark:text-white">EDIX PDF</p>
          <p>Browser-based PDF tools, built in the open and shipped in stages.</p>
          <a className="font-medium text-indigo-600 hover:text-indigo-700" href="#home">Back to top ↑</a>
        </div>
      </footer>
    </main>
  );
}
