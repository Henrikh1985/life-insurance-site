export default function LifeInsuranceLeadSiteHomepage() {
  const benefits = [
    {
      title: "Compare multiple options",
      text: "Review policy types and estimated monthly costs side by side before speaking with an agent.",
    },
    {
      title: "Built for real questions",
      text: "Understand term life, whole life, no-exam options, and what affects pricing before you commit.",
    },
    {
      title: "Lead-ready design",
      text: "Clear calls to action, short forms, and trust signals designed to convert visitors into qualified inquiries.",
    },
  ];

  const policyCards = [
    {
      title: "Term Life Insurance",
      text: "Often the lowest-cost option for income replacement, family protection, and mortgage coverage.",
    },
    {
      title: "Whole Life Insurance",
      text: "Permanent coverage with level premiums and cash-value features for long-term planning.",
    },
    {
      title: "No-Medical-Exam Options",
      text: "Faster approval paths for shoppers who value speed and simplicity.",
    },
  ];

  const faqs = [
    {
      q: "How much life insurance do I need?",
      a: "A common starting point is enough coverage to replace several years of income, cover debts, and protect dependents. A calculator and advisor call can refine it.",
    },
    {
      q: "What affects the monthly premium?",
      a: "Age, health, tobacco use, coverage amount, policy type, and term length usually have the biggest impact on price.",
    },
    {
      q: "Can I get coverage without a medical exam?",
      a: "Yes. Some policies offer accelerated underwriting or no-exam options, though pricing and coverage limits may differ.",
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <header className="border-b border-slate-200 bg-white/80 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <div>
            <div className="text-xl font-semibold tracking-tight">CoveredLife</div>
            <div className="text-sm text-slate-500">Life insurance comparisons made simple</div>
          </div>
          <nav className="hidden gap-6 text-sm md:flex">
            <a href="#how-it-works" className="hover:text-slate-600">How it works</a>
            <a href="#coverage" className="hover:text-slate-600">Coverage types</a>
            <a href="#faq" className="hover:text-slate-600">FAQ</a>
          </nav>
        </div>
      </header>

      <main>
        <section className="mx-auto grid max-w-7xl gap-10 px-6 py-16 md:grid-cols-2 md:items-center md:py-24">
          <div>
            <div className="mb-4 inline-flex rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-medium text-slate-600 shadow-sm">
              Compare quotes • Learn policy basics • Connect with an agent
            </div>
            <h1 className="max-w-2xl text-4xl font-bold tracking-tight md:text-6xl">
              Find life insurance that protects your family without the confusion.
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-8 text-slate-600">
              Get guided quote requests, learn the difference between term and whole life, and connect with licensed agents after you understand your options.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href="#quote-form"
                className="rounded-2xl bg-slate-900 px-5 py-3 text-sm font-medium text-white shadow-lg transition hover:-translate-y-0.5"
              >
                Get My Free Quote
              </a>
              <a
                href="#coverage"
                className="rounded-2xl border border-slate-300 bg-white px-5 py-3 text-sm font-medium text-slate-800 shadow-sm transition hover:-translate-y-0.5"
              >
                Explore Coverage Types
              </a>
            </div>
            <div className="mt-8 grid max-w-lg grid-cols-3 gap-4 text-sm text-slate-600">
              <div className="rounded-2xl bg-white p-4 shadow-sm ring-1 ring-slate-100">
                <div className="text-2xl font-semibold text-slate-900">30 sec</div>
                <div>Lead form</div>
              </div>
              <div className="rounded-2xl bg-white p-4 shadow-sm ring-1 ring-slate-100">
                <div className="text-2xl font-semibold text-slate-900">3+</div>
                <div>Policy paths</div>
              </div>
              <div className="rounded-2xl bg-white p-4 shadow-sm ring-1 ring-slate-100">
                <div className="text-2xl font-semibold text-slate-900">100%</div>
                <div>Educational focus</div>
              </div>
            </div>
          </div>

          <div id="quote-form" className="rounded-3xl bg-white p-6 shadow-2xl ring-1 ring-slate-200 md:p-8">
            <div className="mb-5">
              <h2 className="text-2xl font-semibold tracking-tight">See your life insurance options</h2>
              <p className="mt-2 text-sm text-slate-500">
                Start with a quick quote request. This form is intentionally short to boost conversions.
              </p>
            </div>
            <form className="space-y-4">
              <div className="grid gap-4 md:grid-cols-2">
                <input className="rounded-2xl border border-slate-300 px-4 py-3 outline-none ring-0 focus:border-slate-500" placeholder="Age" />
                <select className="rounded-2xl border border-slate-300 px-4 py-3 outline-none focus:border-slate-500">
                  <option>Coverage amount</option>
                  <option>$100,000</option>
                  <option>$250,000</option>
                  <option>$500,000</option>
                  <option>$1,000,000+</option>
                </select>
              </div>
              <div className="grid gap-4 md:grid-cols-2">
                <select className="rounded-2xl border border-slate-300 px-4 py-3 outline-none focus:border-slate-500">
                  <option>Policy interest</option>
                  <option>Term Life</option>
                  <option>Whole Life</option>
                  <option>No-Exam Option</option>
                  <option>Not Sure Yet</option>
                </select>
                <select className="rounded-2xl border border-slate-300 px-4 py-3 outline-none focus:border-slate-500">
                  <option>Tobacco use</option>
                  <option>No</option>
                  <option>Yes</option>
                </select>
              </div>
              <input className="w-full rounded-2xl border border-slate-300 px-4 py-3 outline-none focus:border-slate-500" placeholder="ZIP code" />
              <input className="w-full rounded-2xl border border-slate-300 px-4 py-3 outline-none focus:border-slate-500" placeholder="Phone number" />
              <input className="w-full rounded-2xl border border-slate-300 px-4 py-3 outline-none focus:border-slate-500" placeholder="Email address" />
              <button className="w-full rounded-2xl bg-slate-900 px-5 py-3 text-sm font-medium text-white shadow-lg transition hover:-translate-y-0.5">
                Get Free Quotes
              </button>
              <p className="text-xs leading-5 text-slate-500">
                By submitting, the visitor agrees to be contacted about coverage options. Add your own consent language and legal copy before launch.
              </p>
            </form>
          </div>
        </section>

        <section id="how-it-works" className="mx-auto max-w-7xl px-6 py-8 md:py-14">
          <div className="mb-8 max-w-2xl">
            <h2 className="text-3xl font-semibold tracking-tight">How this site converts interest into leads</h2>
            <p className="mt-3 text-slate-600">
              The page educates first, then asks for only the information needed to qualify a life insurance prospect.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {benefits.map((item) => (
              <div key={item.title} className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
                <div className="mb-3 text-lg font-semibold">{item.title}</div>
                <p className="text-sm leading-7 text-slate-600">{item.text}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="coverage" className="mx-auto max-w-7xl px-6 py-8 md:py-14">
          <div className="mb-8 max-w-2xl">
            <h2 className="text-3xl font-semibold tracking-tight">Coverage types visitors care about most</h2>
            <p className="mt-3 text-slate-600">
              These cards are designed for both clarity and SEO support when expanded into individual pages later.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {policyCards.map((card) => (
              <div key={card.title} className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
                <div className="mb-3 text-xl font-semibold">{card.title}</div>
                <p className="text-sm leading-7 text-slate-600">{card.text}</p>
                <button className="mt-5 rounded-2xl border border-slate-300 px-4 py-2 text-sm font-medium hover:bg-slate-50">
                  Learn More
                </button>
              </div>
            ))}
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-6 py-8 md:py-14">
          <div className="rounded-[2rem] bg-slate-900 px-8 py-10 text-white shadow-2xl">
            <div className="max-w-3xl">
              <div className="text-sm font-medium uppercase tracking-[0.2em] text-slate-300">Lead gen angle</div>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight md:text-4xl">
                Add city pages, policy guides, and a calculator to turn this into a full lead engine.
              </h2>
              <p className="mt-4 max-w-2xl text-slate-300">
                Expand into pages like “life insurance cost by age,” “term vs whole life,” and location pages for Los Angeles, Glendale, and Pasadena to attract qualified traffic.
              </p>
            </div>
          </div>
        </section>

        <section id="faq" className="mx-auto max-w-5xl px-6 py-8 md:py-14">
          <div className="mb-8 max-w-2xl">
            <h2 className="text-3xl font-semibold tracking-tight">Frequently asked questions</h2>
            <p className="mt-3 text-slate-600">
              Educational FAQ sections can improve both trust and search visibility.
            </p>
          </div>
          <div className="space-y-4">
            {faqs.map((item) => (
              <div key={item.q} className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
                <div className="text-lg font-semibold">{item.q}</div>
                <p className="mt-2 text-sm leading-7 text-slate-600">{item.a}</p>
              </div>
            ))}
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-6 py-8 text-sm text-slate-500 md:flex-row md:items-center md:justify-between">
          <div>© 2026 CoveredLife. Educational website mockup for lead generation.</div>
          <div className="flex gap-5">
            <a href="#" className="hover:text-slate-700">Privacy</a>
            <a href="#" className="hover:text-slate-700">Terms</a>
            <a href="#" className="hover:text-slate-700">Contact</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
