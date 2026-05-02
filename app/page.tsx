export default function Home() {
  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* Hero */}
      <section className="max-w-3xl mx-auto px-6 pt-24 pb-20 text-center">
        <div className="inline-block bg-[#161b22] border border-[#30363d] rounded-full px-4 py-1 text-sm text-[#58a6ff] mb-6">
          Discord + AI-powered code archiving
        </div>
        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-6">
          Archive and search code snippets from Discord
        </h1>
        <p className="text-lg text-[#8b949e] mb-10 max-w-xl mx-auto">
          Connect your Discord server, and we automatically extract every code snippet shared — indexed with AI-generated tags so you can find anything instantly.
        </p>
        <a
          href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-semibold px-8 py-3 rounded-lg transition-colors text-base"
        >
          Get started for $8/mo
        </a>
        <div className="mt-16 bg-[#161b22] border border-[#30363d] rounded-xl p-6 text-left">
          <div className="flex items-center gap-2 mb-4">
            <span className="w-3 h-3 rounded-full bg-[#ff5f57]"></span>
            <span className="w-3 h-3 rounded-full bg-[#febc2e]"></span>
            <span className="w-3 h-3 rounded-full bg-[#28c840]"></span>
            <span className="ml-2 text-xs text-[#8b949e]">#general — snippet-vault</span>
          </div>
          <div className="space-y-3 font-mono text-sm">
            <div className="bg-[#0d1117] rounded-lg p-3 border border-[#30363d]">
              <span className="text-[#58a6ff]">devuser</span>
              <span className="text-[#8b949e]"> shared a snippet · tagged: </span>
              <span className="text-[#3fb950]">python, async, discord.py</span>
              <pre className="mt-2 text-[#c9d1d9] overflow-x-auto">{`async def on_message(msg):
    if msg.author.bot: return
    await process(msg)`}</pre>
            </div>
            <div className="bg-[#0d1117] rounded-lg p-3 border border-[#30363d]">
              <span className="text-[#58a6ff]">codemod</span>
              <span className="text-[#8b949e]"> shared a snippet · tagged: </span>
              <span className="text-[#3fb950]">typescript, react, hooks</span>
              <pre className="mt-2 text-[#c9d1d9] overflow-x-auto">{`const useDebounce = (fn, ms) =>
  useCallback(debounce(fn, ms), [fn]);`}</pre>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-sm mx-auto px-6 pb-20">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Simple pricing</h2>
        <div className="bg-[#161b22] border border-[#58a6ff] rounded-xl p-8 text-center">
          <div className="text-4xl font-bold text-white mb-1">$8<span className="text-lg font-normal text-[#8b949e]">/mo</span></div>
          <div className="text-[#8b949e] mb-6">Everything included</div>
          <ul className="text-left space-y-3 mb-8">
            {[
              "Unlimited Discord servers",
              "AI-generated tags on every snippet",
              "Full-text search across all archives",
              "Discord OAuth login",
              "Channel & server filtering",
              "Export snippets as Gist or file"
            ].map((f) => (
              <li key={f} className="flex items-center gap-3 text-sm">
                <span className="text-[#3fb950] font-bold">✓</span>
                <span>{f}</span>
              </li>
            ))}
          </ul>
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-semibold py-3 rounded-lg transition-colors text-sm"
          >
            Start archiving now
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-8">FAQ</h2>
        <div className="space-y-4">
          {[
            {
              q: "How does the Discord bot extract snippets?",
              a: "You invite our bot to your server and select which channels to monitor. It listens for messages containing code blocks (wrapped in backticks) and automatically saves them to your vault with AI-generated tags."
            },
            {
              q: "Is my code data private and secure?",
              a: "Yes. Each account's snippets are isolated and only accessible after Discord OAuth authentication. We never share or train on your code."
            },
            {
              q: "Can I cancel my subscription anytime?",
              a: "Absolutely. Cancel anytime from your billing portal — no questions asked. Your archived snippets remain accessible until the end of your billing period."
            }
          ].map(({ q, a }) => (
            <div key={q} className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
              <div className="font-semibold text-white mb-2">{q}</div>
              <div className="text-sm text-[#8b949e] leading-relaxed">{a}</div>
            </div>
          ))}
        </div>
      </section>

      <footer className="border-t border-[#30363d] text-center py-6 text-xs text-[#8b949e]">
        © {new Date().getFullYear()} Discord Code Snippet Vault. All rights reserved.
      </footer>
    </main>
  );
}
