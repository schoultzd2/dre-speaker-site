export default function DreSpeakerSite() {
  const highlights = [
    {
      title: "Program Manager, Amazon Web Services",
      description:
        "Leads go-to-market execution, operational planning, and cross-functional business programs supporting AWS marketing initiatives.",
    },
    {
      title: "Air Force Officer & Defense Program Leader",
      description:
        "Brings years of leadership experience managing complex programs, stakeholders, and mission-driven execution environments.",
    },
    {
      title: "Public Speaker",
      description:
        "Speaks on leadership, career transitions, technology, disciplined growth, and building a meaningful career after military service.",
    },
  ];

  const topics = [
    "Military to corporate transition",
    "Leadership under pressure",
    "Career growth in tech without a traditional path",
    "Program management and execution in complex organizations",
    "AI, innovation, and staying relevant in changing industries",
    "Building long-term wealth, discipline, and personal growth",
  ];

  const speakingPoints = [
    "STEM and student career panels",
    "Veteran transition events",
    "Leadership and professional development sessions",
    "Tech, innovation, and career growth discussions",
  ];

  return (
    <main className="min-h-screen bg-neutral-950 text-white">
      <section className="relative overflow-hidden border-b border-white/10">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(59,130,246,0.18),transparent_28%),radial-gradient(circle_at_left,rgba(168,85,247,0.16),transparent_30%)]" />
        <div className="relative mx-auto max-w-6xl px-6 py-20 md:px-10 md:py-28">
          <div className="grid gap-12 md:grid-cols-[1.4fr_0.8fr] md:items-end">
            <div>
              <p className="mb-4 text-sm font-medium uppercase tracking-[0.24em] text-neutral-300">
                Speaker Profile
              </p>
              <h1 className="max-w-4xl text-4xl font-semibold tracking-tight text-white md:text-6xl">
                Dre Schoultz
              </h1>
              <p className="mt-4 max-w-3xl text-lg leading-8 text-neutral-300 md:text-xl">
                Program manager, Air Force officer, and speaker focused on leadership,
                career growth, innovation, and navigating high-performance environments.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <span className="rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm text-neutral-200">
                  Amazon Web Services
                </span>
                <span className="rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm text-neutral-200">
                  U.S. Air Force
                </span>
                <span className="rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm text-neutral-200">
                  Public Speaking
                </span>
              </div>
            </div>

            <div className="rounded-3xl border border-white/10 bg-white/5 p-6 shadow-2xl backdrop-blur">
              <p className="text-sm uppercase tracking-[0.2em] text-neutral-400">
                Signature positioning
              </p>
              <p className="mt-4 text-2xl font-medium leading-9 text-white">
                From military leadership to big tech execution—with practical lessons on growth, discipline, and impact.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-16 md:px-10">
        <div className="grid gap-8 md:grid-cols-3">
          {highlights.map((item) => (
            <div
              key={item.title}
              className="rounded-3xl border border-white/10 bg-white/[0.03] p-6 shadow-lg"
            >
              <h2 className="text-xl font-semibold text-white">{item.title}</h2>
              <p className="mt-3 text-sm leading-7 text-neutral-300">{item.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="border-y border-white/10 bg-white/[0.02]">
        <div className="mx-auto grid max-w-6xl gap-12 px-6 py-16 md:grid-cols-[1.2fr_0.8fr] md:px-10">
          <div>
            <p className="text-sm font-medium uppercase tracking-[0.22em] text-neutral-400">
              About
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white md:text-4xl">
              A grounded voice on leadership, transition, and building a modern career
            </h2>
            <p className="mt-6 max-w-3xl text-base leading-8 text-neutral-300 md:text-lg">
              Dre Schoultz brings a perspective shaped by military service, program leadership,
              and work inside a fast-moving global technology environment. His background spans
              defense, operations, execution, and business leadership, allowing him to connect
              with students, professionals, veterans, and organizations looking for practical,
              credible insight.
            </p>
            <p className="mt-5 max-w-3xl text-base leading-8 text-neutral-300 md:text-lg">
              Whether speaking about career transitions, growth without a traditional path,
              disciplined leadership, or the role of innovation and AI in the future of work,
              he focuses on clear lessons people can apply immediately.
            </p>
          </div>

          <div className="rounded-3xl border border-white/10 bg-neutral-900 p-6">
            <p className="text-sm font-medium uppercase tracking-[0.22em] text-neutral-400">
              Best fit audiences
            </p>
            <div className="mt-5 space-y-3">
              {speakingPoints.map((point) => (
                <div
                  key={point}
                  className="rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-neutral-200"
                >
                  {point}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-16 md:px-10">
        <div className="grid gap-10 md:grid-cols-[0.9fr_1.1fr]">
          <div>
            <p className="text-sm font-medium uppercase tracking-[0.22em] text-neutral-400">
              Speaking topics
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white md:text-4xl">
              Themes I speak on
            </h2>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {topics.map((topic) => (
              <div
                key={topic}
                className="rounded-3xl border border-white/10 bg-white/[0.03] p-5 text-sm leading-7 text-neutral-200"
              >
                {topic}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-20 md:px-10">
        <div className="rounded-[2rem] border border-white/10 bg-gradient-to-br from-white/[0.06] to-white/[0.02] p-8 md:p-10">
          <p className="text-sm font-medium uppercase tracking-[0.22em] text-neutral-400">
            Contact
          </p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white md:text-4xl">
            Interested in a speaking engagement or panel?
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-8 text-neutral-300 md:text-lg">
            Available for student panels, professional development events, leadership discussions,
            veteran transition conversations, and selected tech and innovation speaking opportunities.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href="mailto:yourname@email.com"
              className="rounded-2xl bg-white px-5 py-3 text-sm font-medium text-neutral-950 transition hover:opacity-90"
            >
              Book an engagement
            </a>
            <a
              href="#"
              className="rounded-2xl border border-white/15 px-5 py-3 text-sm font-medium text-white transition hover:bg-white/5"
            >
              LinkedIn
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
