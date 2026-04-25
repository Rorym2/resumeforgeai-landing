export default function PrivacyPage() {
  return (
    <main className="min-h-screen bg-white text-gray-900">
      <div className="max-w-3xl mx-auto px-6 py-24">
        <h1 className="text-4xl font-bold mb-2">Privacy Policy</h1>
        <p className="text-gray-400 text-sm mb-12">Last updated: April 2026</p>

        <div className="prose prose-gray max-w-none space-y-10 text-gray-600 leading-relaxed">

          <section>
            <h2 className="text-xl font-semibold text-gray-900 mb-3">1. Who We Are</h2>
            <p>
              ResumeForge AI is a product of Mitchell Strategic Solutions LLC (&ldquo;we&rdquo;, &ldquo;us&rdquo;, &ldquo;our&rdquo;).
              We provide an AI-powered resume and cover letter optimization service available on iOS and Android.
              You can reach us at{" "}
              <a href="mailto:mitchellstrategicsolutions@gmail.com" className="text-indigo-600 underline">
                mitchellstrategicsolutions@gmail.com
              </a>
              .
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-gray-900 mb-3">2. What We Collect</h2>
            <ul className="list-disc pl-6 space-y-2">
              <li><strong>Account information</strong> — your email address when you sign up.</li>
              <li><strong>Resume content</strong> — the text of the resume files you upload. We extract the text to run our AI pipeline and store it linked to your account so you can access your history.</li>
              <li><strong>Job descriptions</strong> — the job listing text or URLs you submit.</li>
              <li><strong>Generated documents</strong> — the optimized resume and cover letter we produce for you.</li>
              <li><strong>Usage data</strong> — how many generations you have used in a given month, for free tier enforcement.</li>
              <li><strong>Payment information</strong> — handled entirely by Apple App Store or Google Play. We never see or store your payment card details.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-gray-900 mb-3">3. How We Use Your Data</h2>
            <ul className="list-disc pl-6 space-y-2">
              <li>To run the AI pipeline and return your optimized resume and cover letter.</li>
              <li>To save your document history so you can access past generations.</li>
              <li>To enforce the free tier limit (3 generations per month).</li>
              <li>To send you transactional emails (account confirmation, password reset).</li>
              <li>We do <strong>not</strong> use your resume content to train AI models.</li>
              <li>We do <strong>not</strong> sell your data to third parties.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-gray-900 mb-3">4. Third-Party Services</h2>
            <p className="mb-3">We use the following third-party services to operate the app:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li><strong>Supabase</strong> — database and authentication. Your account data and document history are stored in Supabase-hosted PostgreSQL. <a href="https://supabase.com/privacy" className="text-indigo-600 underline">Supabase Privacy Policy</a>.</li>
              <li><strong>Anthropic Claude API</strong> — AI generation. Your resume text and job description are sent to Anthropic&apos;s API to produce the optimized output. <a href="https://www.anthropic.com/privacy" className="text-indigo-600 underline">Anthropic Privacy Policy</a>.</li>
              <li><strong>RevenueCat</strong> — subscription management. Manages your in-app subscription status. <a href="https://www.revenuecat.com/privacy" className="text-indigo-600 underline">RevenueCat Privacy Policy</a>.</li>
              <li><strong>Apple App Store / Google Play</strong> — payment processing for subscriptions.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-gray-900 mb-3">5. Data Retention</h2>
            <p>
              We retain your account data and generated documents for as long as your account is active.
              You may delete your account and all associated data at any time by contacting us at{" "}
              <a href="mailto:mitchellstrategicsolutions@gmail.com" className="text-indigo-600 underline">
                mitchellstrategicsolutions@gmail.com
              </a>
              . We will process deletion requests within 30 days.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-gray-900 mb-3">6. Your Rights</h2>
            <p>
              Depending on where you live, you may have the right to access, correct, or delete the personal
              data we hold about you. To exercise any of these rights, contact us at{" "}
              <a href="mailto:mitchellstrategicsolutions@gmail.com" className="text-indigo-600 underline">
                mitchellstrategicsolutions@gmail.com
              </a>
              .
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-gray-900 mb-3">7. Children&apos;s Privacy</h2>
            <p>
              ResumeForge AI is not directed at children under 13. We do not knowingly collect personal
              information from children under 13. If you believe a child has provided us with personal
              information, please contact us and we will delete it promptly.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-gray-900 mb-3">8. Changes to This Policy</h2>
            <p>
              We may update this policy from time to time. We will notify you of significant changes
              by posting the new policy on this page with an updated date. Your continued use of the
              app after changes are posted constitutes acceptance of the updated policy.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-gray-900 mb-3">9. Contact</h2>
            <p>
              Questions about this Privacy Policy? Contact us at{" "}
              <a href="mailto:mitchellstrategicsolutions@gmail.com" className="text-indigo-600 underline">
                mitchellstrategicsolutions@gmail.com
              </a>
              .
            </p>
          </section>

        </div>

        <div className="mt-16 pt-8 border-t border-gray-100">
          <a href="/" className="text-indigo-600 text-sm hover:underline">&larr; Back to ResumeForge AI</a>
        </div>
      </div>
    </main>
  );
}
