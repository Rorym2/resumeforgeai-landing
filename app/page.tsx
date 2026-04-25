"use client";

import { useState } from "react";

export default function Home() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!email) return;
    setStatus("loading");
    setErrorMsg("");

    try {
      const res = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Something went wrong");
      setStatus("success");
      setEmail("");
    } catch (err: unknown) {
      setStatus("error");
      setErrorMsg(err instanceof Error ? err.message : "Something went wrong. Try again.");
    }
  }

  return (
    <main className="min-h-screen bg-white text-gray-900">
      {/* Nav */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur border-b border-gray-100">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">R</span>
            </div>
            <span className="font-semibold text-gray-900">ResumeForge AI</span>
          </div>
          <a
            href="#early-access"
            className="bg-indigo-600 text-white text-sm font-medium px-4 py-2 rounded-lg hover:bg-indigo-700 transition-colors"
          >
            Get Early Access
          </a>
        </div>
      </nav>

      {/* Hero */}
      <section className="pt-32 pb-24 px-6 text-center bg-gradient-to-b from-indigo-50 to-white">
        <div className="max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 bg-indigo-100 text-indigo-700 text-sm font-medium px-3 py-1 rounded-full mb-6">
            <span className="w-2 h-2 bg-indigo-500 rounded-full animate-pulse" />
            Now in Beta
          </div>
          <h1 className="text-5xl font-bold leading-tight tracking-tight text-gray-900 mb-6">
            Land the job.
            <br />
            <span className="text-indigo-600">Beat the ATS.</span>
          </h1>
          <p className="text-xl text-gray-500 mb-10 max-w-2xl mx-auto">
            ResumeForge AI rewrites your resume and cover letter to match any job description —
            optimized for applicant tracking systems — in under 30 seconds.
          </p>

          {/* Email capture */}
          <div id="early-access" className="max-w-md mx-auto">
            {status === "success" ? (
              <div className="bg-green-50 border border-green-200 text-green-700 rounded-xl px-6 py-4 font-medium">
                You&apos;re on the list! We&apos;ll email you when we launch.
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3">
                <input
                  type="email"
                  required
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="flex-1 px-4 py-3 rounded-xl border border-gray-300 text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                />
                <button
                  type="submit"
                  disabled={status === "loading"}
                  className="bg-indigo-600 text-white font-semibold px-6 py-3 rounded-xl hover:bg-indigo-700 transition-colors disabled:opacity-60 whitespace-nowrap"
                >
                  {status === "loading" ? "Joining..." : "Get Early Access"}
                </button>
              </form>
            )}
            {status === "error" && (
              <p className="text-red-500 text-sm mt-2">{errorMsg}</p>
            )}
            <p className="text-gray-400 text-sm mt-3">Free to start. No credit card required.</p>
          </div>

          {/* App store badges */}
          <div className="flex items-center justify-center gap-4 mt-10">
            <div className="flex items-center gap-2 bg-gray-900 text-white px-5 py-3 rounded-xl opacity-40 cursor-not-allowed select-none">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98l-.09.06c-.22.14-2.05 1.19-2.03 3.56.02 2.8 2.46 3.74 2.49 3.75-.03.07-.38 1.31-1.21 2.31M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
              </svg>
              <div className="text-left">
                <div className="text-xs text-gray-400 leading-none">Download on the</div>
                <div className="text-sm font-semibold leading-tight">App Store</div>
              </div>
            </div>
            <div className="flex items-center gap-2 bg-gray-900 text-white px-5 py-3 rounded-xl opacity-40 cursor-not-allowed select-none">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M3.18 23.76c.3.17.64.24.99.19l12.6-12.6-3.06-3.07L3.18 23.76zM.56 1.12C.21 1.54 0 2.18 0 3.01v17.98c0 .83.21 1.47.56 1.89l.1.09L11.03 12.6v-.24L.66 1.03l-.1.09zM20.44 10.03l-2.95-1.7-3.29 3.27 3.29 3.27 2.97-1.71c.85-.49.85-1.29-.02-1.83zM4.17.24l12.6 12.6c-.35.05-.69-.02-.99-.19L4.17.24z" />
              </svg>
              <div className="text-left">
                <div className="text-xs text-gray-400 leading-none">Get it on</div>
                <div className="text-sm font-semibold leading-tight">Google Play</div>
              </div>
            </div>
          </div>
          <p className="text-gray-400 text-xs mt-2">Available soon on iOS &amp; Android</p>
        </div>
      </section>

      {/* Stats strip */}
      <section className="py-6 bg-gray-50 border-y border-gray-100">
        <div className="max-w-4xl mx-auto px-6 flex flex-wrap justify-center gap-8 text-center">
          {[
            { stat: "< 30s", label: "Average generation time" },
            { stat: "6-step", label: "AI pipeline" },
            { stat: "PDF + DOCX", label: "Format support" },
            { stat: "ATS-ready", label: "Output format" },
          ].map(({ stat, label }) => (
            <div key={label}>
              <div className="text-2xl font-bold text-indigo-600">{stat}</div>
              <div className="text-sm text-gray-500">{label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section className="py-24 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">How it works</h2>
            <p className="text-gray-500 text-lg">Three steps from resume to offer-ready.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-10">
            {[
              {
                step: "01",
                title: "Upload your resume",
                description:
                  "Upload your existing resume as a PDF or DOCX. Our AI parses it into structured data.",
              },
              {
                step: "02",
                title: "Paste the job description",
                description:
                  "Copy the job listing or paste the URL. We extract requirements, keywords, and tone.",
              },
              {
                step: "03",
                title: "Get your tailored documents",
                description:
                  "In under 30 seconds, receive an ATS-optimized resume and a targeted cover letter — both export-ready.",
              },
            ].map(({ step, title, description }) => (
              <div key={step}>
                <div className="text-6xl font-black text-indigo-100 mb-4 leading-none">{step}</div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{title}</h3>
                <p className="text-gray-500">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-24 px-6 bg-gray-50">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Built to get you interviews</h2>
            <p className="text-gray-500 text-lg">Not just a word swapper. A real AI pipeline.</p>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            {[
              {
                icon: "🎯",
                title: "ATS Keyword Optimization",
                description:
                  "We analyze the job description and inject the exact keywords ATS systems scan for — without fabricating experience.",
              },
              {
                icon: "✉️",
                title: "Tailored Cover Letters",
                description:
                  "Every cover letter is written from scratch for the specific role, company, and tone of the job posting.",
              },
              {
                icon: "🔗",
                title: "Job URL Import",
                description:
                  "Paste a link to any Indeed, ZipRecruiter, or LinkedIn job listing and we pull the description automatically.",
              },
              {
                icon: "📄",
                title: "PDF & DOCX Support",
                description: "Upload in any format, export in any format. No formatting headaches.",
              },
              {
                icon: "📊",
                title: "Match Score",
                description:
                  "See how well your original resume matched the job — and how much we improved it.",
              },
              {
                icon: "📁",
                title: "Document History",
                description:
                  "Every generation is saved. Re-open, re-export, or regenerate against a new job anytime.",
              },
            ].map(({ icon, title, description }) => (
              <div key={title} className="bg-white rounded-2xl p-6 border border-gray-200">
                <div className="text-3xl mb-3">{icon}</div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{title}</h3>
                <p className="text-gray-500 text-sm">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="py-24 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Simple pricing</h2>
            <p className="text-gray-500 text-lg">Start free. Upgrade when you land the interview.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {/* Free */}
            <div className="border border-gray-200 rounded-2xl p-6">
              <div className="text-sm font-medium text-gray-500 mb-1">Free</div>
              <div className="text-4xl font-bold text-gray-900 mb-1">$0</div>
              <div className="text-gray-400 text-sm mb-6">Forever</div>
              <ul className="space-y-3 text-sm text-gray-600 mb-8">
                {[
                  "3 generations / month",
                  "PDF & DOCX upload",
                  "Resume + cover letter",
                  "Document history",
                ].map((f) => (
                  <li key={f} className="flex items-center gap-2">
                    <span className="text-green-500">✓</span> {f}
                  </li>
                ))}
              </ul>
              <a
                href="#early-access"
                className="block text-center border border-gray-300 text-gray-700 font-medium py-2.5 rounded-xl hover:bg-gray-50 transition-colors"
              >
                Get Started
              </a>
            </div>

            {/* Pro Monthly */}
            <div className="border-2 border-indigo-600 rounded-2xl p-6 relative">
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-indigo-600 text-white text-xs font-semibold px-3 py-1 rounded-full whitespace-nowrap">
                MOST POPULAR
              </div>
              <div className="text-sm font-medium text-indigo-600 mb-1">Pro Monthly</div>
              <div className="text-4xl font-bold text-gray-900 mb-1">$12.99</div>
              <div className="text-gray-400 text-sm mb-6">per month</div>
              <ul className="space-y-3 text-sm text-gray-600 mb-8">
                {[
                  "Unlimited generations",
                  "PDF & DOCX upload",
                  "Resume + cover letter",
                  "Job URL import",
                  "Document history",
                  "Priority support",
                ].map((f) => (
                  <li key={f} className="flex items-center gap-2">
                    <span className="text-green-500">✓</span> {f}
                  </li>
                ))}
              </ul>
              <a
                href="#early-access"
                className="block text-center bg-indigo-600 text-white font-semibold py-2.5 rounded-xl hover:bg-indigo-700 transition-colors"
              >
                Get Early Access
              </a>
            </div>

            {/* Pro Annual */}
            <div className="border border-gray-200 rounded-2xl p-6">
              <div className="text-sm font-medium text-gray-500 mb-1">Pro Annual</div>
              <div className="text-4xl font-bold text-gray-900 mb-1">$95.88</div>
              <div className="text-gray-400 text-sm mb-6">per year &middot; $7.99/mo</div>
              <ul className="space-y-3 text-sm text-gray-600 mb-8">
                {[
                  "Everything in Pro Monthly",
                  "38% savings vs monthly",
                  "Early access to new features",
                ].map((f) => (
                  <li key={f} className="flex items-center gap-2">
                    <span className="text-green-500">✓</span> {f}
                  </li>
                ))}
              </ul>
              <a
                href="#early-access"
                className="block text-center border border-gray-300 text-gray-700 font-medium py-2.5 rounded-xl hover:bg-gray-50 transition-colors"
              >
                Get Early Access
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-24 px-6 bg-indigo-600 text-white text-center">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-3xl font-bold mb-4">Ready to stop getting ghosted?</h2>
          <p className="text-indigo-200 text-lg mb-10">
            Join the waitlist. We&apos;ll notify you the moment the app is live.
          </p>
          {status === "success" ? (
            <div className="bg-white/20 border border-white/30 text-white rounded-xl px-6 py-4 font-medium max-w-md mx-auto">
              You&apos;re on the list!
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <input
                type="email"
                required
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="flex-1 px-4 py-3 rounded-xl text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-white"
              />
              <button
                type="submit"
                disabled={status === "loading"}
                className="bg-white text-indigo-600 font-semibold px-6 py-3 rounded-xl hover:bg-indigo-50 transition-colors disabled:opacity-60 whitespace-nowrap"
              >
                {status === "loading" ? "Joining..." : "Notify Me"}
              </button>
            </form>
          )}
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-6 border-t border-gray-100">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-gray-400">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-indigo-600 rounded flex items-center justify-center">
              <span className="text-white font-bold text-xs">R</span>
            </div>
            <span className="text-gray-500 font-medium">ResumeForge AI</span>
          </div>
          <div>&copy; {new Date().getFullYear()} Mitchell Strategic Solutions LLC. All rights reserved.</div>
          <div className="flex gap-4">
            <a href="/privacy" className="hover:text-gray-600 transition-colors">Privacy</a>
            <a href="/terms" className="hover:text-gray-600 transition-colors">Terms</a>
          </div>
        </div>
      </footer>
    </main>
  );
}
