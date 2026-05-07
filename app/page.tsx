export default function Home() {
  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* Hero */}
      <section className="max-w-4xl mx-auto px-6 pt-24 pb-20 text-center">
        <span className="inline-block mb-4 px-3 py-1 rounded-full bg-[#161b22] border border-[#30363d] text-[#58a6ff] text-xs font-medium tracking-wide uppercase">
          Database Tools
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-5">
          Visualize Database Schema Changes{' '}
          <span className="text-[#58a6ff]">Over Time</span>
        </h1>
        <p className="text-lg text-[#8b949e] max-w-2xl mx-auto mb-8">
          Connect to any Git repository, parse SQL migration files, and generate interactive animated timelines showing exactly how your schema evolved — with full impact analysis at every step.
        </p>
        <a
          href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || '#'}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-semibold px-8 py-3 rounded-lg transition-colors text-base"
        >
          Get Started — $18/mo
        </a>
        <p className="mt-4 text-sm text-[#6e7681]">Cancel anytime. No lock-in.</p>

        {/* Fake timeline preview */}
        <div className="mt-14 bg-[#161b22] border border-[#30363d] rounded-xl p-6 text-left">
          <p className="text-xs text-[#6e7681] mb-4 font-mono">repo: acme/backend — 12 migrations detected</p>
          <div className="relative pl-6">
            {[
              { date: '2024-01-08', label: 'Add users table', color: 'bg-[#3fb950]', tag: 'CREATE' },
              { date: '2024-02-14', label: 'Add orders + FK constraint', color: 'bg-[#58a6ff]', tag: 'ALTER' },
              { date: '2024-03-22', label: 'Index on orders.user_id', color: 'bg-[#d2a8ff]', tag: 'INDEX' },
              { date: '2024-05-01', label: 'Drop legacy sessions table', color: 'bg-[#f85149]', tag: 'DROP' },
            ].map((item, i) => (
              <div key={i} className="flex items-start gap-4 mb-5 last:mb-0">
                <div className="flex flex-col items-center">
                  <div className={`w-3 h-3 rounded-full mt-1 ${item.color}`} />
                  {i < 3 && <div className="w-px h-8 bg-[#30363d] mt-1" />}
                </div>
                <div>
                  <span className="text-xs text-[#6e7681] font-mono">{item.date}</span>
                  <p className="text-sm text-[#c9d1d9] font-medium">{item.label}</p>
                </div>
                <span className={`ml-auto text-xs font-mono px-2 py-0.5 rounded border ${
                  item.tag === 'DROP' ? 'border-[#f85149] text-[#f85149]' :
                  item.tag === 'CREATE' ? 'border-[#3fb950] text-[#3fb950]' :
                  item.tag === 'INDEX' ? 'border-[#d2a8ff] text-[#d2a8ff]' :
                  'border-[#58a6ff] text-[#58a6ff]'
                }`}>{item.tag}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-md mx-auto px-6 pb-20">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Simple Pricing</h2>
        <div className="bg-[#161b22] border border-[#58a6ff] rounded-xl p-8">
          <div className="flex items-end gap-1 mb-1">
            <span className="text-4xl font-bold text-white">$18</span>
            <span className="text-[#8b949e] mb-1">/month</span>
          </div>
          <p className="text-[#8b949e] text-sm mb-6">Everything you need to track schema drift.</p>
          <ul className="space-y-3 mb-8">
            {[
              'Unlimited Git repo connections',
              'Animated schema migration timelines',
              'SQL & ORM migration file parsing',
              'Impact analysis per migration',
              'GitHub & GitLab support',
              'Export timelines as PNG / SVG',
            ].map((f) => (
              <li key={f} className="flex items-center gap-3 text-sm">
                <span className="text-[#3fb950] font-bold">✓</span>
                <span>{f}</span>
              </li>
            ))}
          </ul>
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || '#'}
            className="block text-center bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-semibold px-6 py-3 rounded-lg transition-colors"
          >
            Subscribe Now
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-8">FAQ</h2>
        <div className="space-y-6">
          {[
            {
              q: 'Which migration formats are supported?',
              a: 'SchemaTimeline parses raw SQL files, Flyway, Liquibase, Rails ActiveRecord migrations, Alembic (Python), and Prisma migrate — covering the most common stacks.'
            },
            {
              q: 'Do you store my database credentials?',
              a: 'Never. We only access your Git repository via OAuth tokens to read migration files. No direct database connection is required.'
            },
            {
              q: 'Can I cancel my subscription at any time?',
              a: 'Yes. Cancel from your billing portal at any time and you will retain access until the end of your billing period. No questions asked.'
            }
          ].map(({ q, a }) => (
            <div key={q} className="border border-[#30363d] rounded-lg p-5">
              <p className="font-semibold text-white mb-2">{q}</p>
              <p className="text-sm text-[#8b949e] leading-relaxed">{a}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="border-t border-[#21262d] text-center py-6 text-xs text-[#6e7681]">
        © {new Date().getFullYear()} SchemaTimeline. All rights reserved.
      </footer>
    </main>
  )
}
