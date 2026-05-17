import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Life Insurance for People Over 40 | Rates, Options & Tips",
  description:
    "Looking for life insurance after 40? Compare term and whole life options, understand how age affects your rates, and find the right coverage for your stage of life.",
  alternates: {
    canonical: "/life-insurance-for-people-over-40",
  },
  openGraph: {
    title: "Life Insurance for People Over 40 | Rates, Options & Tips",
    description:
      "Compare life insurance options after 40. Learn how age affects premiums, which policy types make sense, and how to get affordable coverage.",
    type: "article",
  },
};

const faqs = [
  {
    q: "Is it too late to get life insurance at 40, 50, or 55?",
    a: "Not at all. Most insurers offer term and permanent policies up to age 70 or beyond. The key is acting sooner rather than later — each year you wait, premiums rise and health conditions become more relevant.",
  },
  {
    q: "What is the best type of life insurance for someone over 40?",
    a: "Term life insurance is usually the most affordable option if you have specific coverage needs — like protecting a mortgage or replacing income for dependents. Whole life or universal life make sense if you want lifelong coverage and a cash value component.",
  },
  {
    q: "How much does life insurance cost after 40?",
    a: "A healthy 40-year-old can get a $500,000 20-year term policy for roughly $30–$50/month. At 50, expect $80–$150/month for similar coverage. Rates vary significantly based on health, gender, and the insurer.",
  },
  {
    q: "Do I need a medical exam to get life insurance over 40?",
    a: "Not always. Many insurers offer no-exam policies with simplified or guaranteed underwriting. However, fully underwritten policies (with an exam) typically offer lower rates, especially if you're in good health.",
  },
  {
    q: "Can I get life insurance if I have a pre-existing condition?",
    a: "Yes, though some conditions affect your rate or eligibility. Common conditions like controlled hypertension or type 2 diabetes are often insurable — you may just pay a higher premium. Some insurers specialize in high-risk applicants.",
  },
];

const options = [
  {
    title: "20-Year Term",
    best: "Best for: Ages 40–45 with dependents or a mortgage",
    description:
      "Locks in today's rates for 20 years. Coverage ends at the term's close, but it's the most affordable way to get large coverage amounts during your highest-responsibility years.",
  },
  {
    title: "10-Year Term",
    best: "Best for: Ages 50–60 with a specific short-term need",
    description:
      "Lower premiums, shorter commitment. Useful if your kids are nearly grown or your mortgage is almost paid off and you just need a bridge.",
  },
  {
    title: "Whole Life",
    best: "Best for: Estate planning or lifelong coverage needs",
    description:
      "Premiums never increase, coverage never expires, and cash value grows tax-deferred. More expensive than term, but designed to last your entire life.",
  },
  {
    title: "No-Exam / Simplified Issue",
    best: "Best for: Those with health concerns or who want speed",
    description:
      "Skip the medical exam and get approved in days. Coverage limits are lower and premiums are higher, but it's accessible even if traditional policies are difficult to qualify for.",
  },
];

export default function LifeInsuranceOver40Page() {
  return (
    <main className="min-h-screen bg-white text-gray-900">
      {/* Hero */}
      <section className="bg-gradient-to-br from-blue-950 to-blue-800 text-white px-6 py-20">
        <div className="max-w-3xl mx-auto">
          <p className="text-blue-300 text-sm font-semibold uppercase tracking-widest mb-3">
            Coverage Planning
          </p>
          <h1 className="text-4xl md:text-5xl font-bold leading-tight mb-5">
            Life Insurance for People Over 40
          </h1>
          <p className="text-blue-100 text-lg leading-relaxed max-w-2xl">
            Your 40s and 50s are often when life insurance matters most — and
            when most people finally get serious about it. Here&apos;s what you
            need to know to make the right decision at this stage of life.
          </p>
        </div>
      </section>

      {/* Intro */}
      <section className="max-w-3xl mx-auto px-6 py-14">
        <h2 className="text-2xl font-bold mb-4">
          Why Your 40s Are a Critical Window
        </h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          By the time most people hit 40, the stakes are real: a mortgage,
          children still in school, a spouse who depends on your income, or
          aging parents who might need support. Life insurance isn&apos;t
          abstract anymore — it&apos;s the financial floor that keeps everything
          else standing if something happens to you.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          The good news: you&apos;re not too late. Most people over 40 are still
          insurable, often at rates they consider surprisingly reasonable. The
          key is understanding how age affects your options and acting before
          health conditions make things more complicated.
        </p>
        <p className="text-gray-700 leading-relaxed">
          The difficult reality: premiums rise meaningfully with each passing
          year. A policy you could have locked in at 40 for $35/month may cost
          $70/month at 48 and $130/month at 55 — for the exact same coverage.
          Time genuinely matters here.
        </p>
      </section>

      {/* How age affects rates */}
      <section className="bg-gray-50 px-6 py-14">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-2xl font-bold mb-6">
            How Age Affects Life Insurance Rates
          </h2>
          <p className="text-gray-700 leading-relaxed mb-8">
            Insurers price risk based on life expectancy and health probability.
            As you age, both work against you — not dramatically at 40, but
            noticeably by 50 and significantly by 60. Here&apos;s a rough look
            at what a healthy non-smoker might pay for a $500,000 20-year term
            policy:
          </p>
          <div className="overflow-x-auto rounded-xl border border-gray-200">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-blue-950 text-white">
                  <th className="text-left px-5 py-3 font-semibold">Age</th>
                  <th className="text-left px-5 py-3 font-semibold">Male (est.)</th>
                  <th className="text-left px-5 py-3 font-semibold">Female (est.)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {[
                  { age: "40", male: "$35–$50/mo", female: "$28–$42/mo" },
                  { age: "45", male: "$55–$80/mo", female: "$44–$65/mo" },
                  { age: "50", male: "$90–$130/mo", female: "$70–$105/mo" },
                  { age: "55", male: "$150–$210/mo", female: "$115–$165/mo" },
                  { age: "60", male: "$260–$370/mo", female: "$190–$270/mo" },
                ].map((row) => (
                  <tr key={row.age} className="bg-white hover:bg-blue-50 transition-colors">
                    <td className="px-5 py-3 font-medium">{row.age}</td>
                    <td className="px-5 py-3 text-gray-600">{row.male}</td>
                    <td className="px-5 py-3 text-gray-600">{row.female}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-gray-400 mt-3">
            Estimates for illustrative purposes. Actual rates depend on health,
            insurer, and coverage term.
          </p>
        </div>
      </section>

      {/* Policy options */}
      <section className="max-w-3xl mx-auto px-6 py-14">
        <h2 className="text-2xl font-bold mb-2">
          Which Policy Type Makes Sense After 40?
        </h2>
        <p className="text-gray-600 mb-8">
          There&apos;s no single right answer — it depends on why you need coverage and for how long.
        </p>
        <div className="grid gap-5">
          {options.map((opt) => (
            <div
              key={opt.title}
              className="border border-gray-200 rounded-xl p-6 hover:border-blue-300 hover:shadow-sm transition-all"
            >
              <h3 className="text-lg font-bold text-blue-900 mb-1">{opt.title}</h3>
              <p className="text-xs font-semibold text-blue-500 uppercase tracking-wide mb-3">
                {opt.best}
              </p>
              <p className="text-gray-700 text-sm leading-relaxed">{opt.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* What to watch out for */}
      <section className="bg-gray-50 px-6 py-14">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-2xl font-bold mb-6">
            Common Mistakes People Over 40 Make
          </h2>
          <ul className="space-y-5">
            {[
              {
                title: "Waiting for a \"better time\"",
                body: "There is no better time. Every year you delay, you pay more and risk a health event that limits your options.",
              },
              {
                title: "Underestimating how much coverage you need",
                body: "A $250,000 policy sounds like a lot until you factor in 15 years of income replacement, a mortgage balance, and college costs.",
              },
              {
                title: "Assuming you can't qualify due to health issues",
                body: "Many common conditions — managed diabetes, controlled blood pressure, past procedures — are insurable. Get a quote before assuming the worst.",
              },
              {
                title: "Choosing the cheapest policy without reading the terms",
                body: "Some low-cost policies have exclusions, rate increases after a period, or graded benefits that delay full payout. Read carefully.",
              },
              {
                title: "Not naming or updating beneficiaries",
                body: "A life insurance policy is only as good as its beneficiary designation. If it still says an ex-spouse or a deceased parent, fix it today.",
              },
            ].map((item) => (
              <li key={item.title} className="flex gap-4">
                <span className="mt-1 shrink-0 w-5 h-5 rounded-full bg-red-100 text-red-600 flex items-center justify-center text-xs font-bold">✕</span>
                <div>
                  <p className="font-semibold text-gray-900">{item.title}</p>
                  <p className="text-gray-600 text-sm mt-0.5">{item.body}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-3xl mx-auto px-6 py-14">
        <h2 className="text-2xl font-bold mb-8">Frequently Asked Questions</h2>
        <div className="space-y-6">
          {faqs.map((faq) => (
            <div key={faq.q} className="border-b border-gray-100 pb-6">
              <h3 className="font-semibold text-gray-900 mb-2">{faq.q}</h3>
              <p className="text-gray-600 text-sm leading-relaxed">{faq.a}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-blue-950 text-white px-6 py-16 text-center">
        <h2 className="text-3xl font-bold mb-4">
          Ready to Find the Right Coverage?
        </h2>
        <p className="text-blue-200 max-w-xl mx-auto mb-8">
          Use our calculator to estimate how much coverage you need, or explore
          your policy options without any pressure.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="/#calculator"
            className="bg-white text-blue-950 font-bold px-8 py-3 rounded-full hover:bg-blue-100 transition-colors"
          >
            Try the Calculator
          </a>
          <a
            href="/"
            className="border border-blue-400 text-white font-semibold px-8 py-3 rounded-full hover:bg-blue-900 transition-colors"
          >
            Learn More
          </a>
        </div>
      </section>
    </main>
  );
}
