export default function TermsPage() {
  return (
    <main className="min-h-screen bg-white text-gray-900">
      <div className="max-w-3xl mx-auto px-6 py-24">
        <h1 className="text-4xl font-bold mb-2">Terms of Service</h1>
        <p className="text-gray-400 text-sm mb-12">Last updated: April 2026</p>

        <div className="prose prose-gray max-w-none space-y-10 text-gray-600 leading-relaxed">

          <section>
            <h2 className="text-xl font-semibold text-gray-900 mb-3">1. Agreement</h2>
            <p>
              By downloading, installing, or using ResumeForge AI (&ldquo;the App&rdquo;), you agree to be
              bound by these Terms of Service. The App is operated by Mitchell Strategic Solutions LLC
              (&ldquo;we&rdquo;, &ldquo;us&rdquo;, &ldquo;our&rdquo;). If you do not agree, do not use the App.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-gray-900 mb-3">2. What the App Does</h2>
            <p>
              ResumeForge AI uses artificial intelligence to rewrite your resume and generate a cover
              letter tailored to a specific job description. The output is intended as a starting point
              to assist your job search — not a guarantee of employment or interview success. You are
              responsible for reviewing all generated content for accuracy before submitting it to employers.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-gray-900 mb-3">3. Your Account</h2>
            <p>
              You must provide a valid email address to create an account. You are responsible for
              maintaining the security of your account credentials. You may not share your account
              with others or use the App on behalf of another person without their consent.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-gray-900 mb-3">4. Subscriptions and Billing</h2>
            <ul className="list-disc pl-6 space-y-2">
              <li><strong>Free tier</strong> — 3 AI generations per calendar month at no charge.</li>
              <li><strong>Pro Monthly</strong> — $12.99 per month, unlimited generations.</li>
              <li><strong>Pro Annual</strong> — $95.88 per year ($7.99/month), unlimited generations.</li>
              <li>Subscriptions are billed through the Apple App Store or Google Play and are subject to their respective terms.</li>
              <li>Subscriptions renew automatically unless cancelled at least 24 hours before the end of the current period.</li>
              <li>To cancel, manage your subscription in your App Store or Google Play account settings.</li>
              <li>We do not offer refunds except where required by applicable law or the platform&apos;s own refund policy.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-gray-900 mb-3">5. Acceptable Use</h2>
            <p className="mb-3">You agree not to:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Use the App to generate content that is fraudulent, defamatory, or misleading.</li>
              <li>Attempt to reverse-engineer, scrape, or abuse the App&apos;s API.</li>
              <li>Use automated scripts or bots to generate content at scale.</li>
              <li>Upload files containing malware or malicious code.</li>
              <li>Share your account credentials or allow others to use your subscription.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-gray-900 mb-3">6. Your Content</h2>
            <p>
              You retain ownership of the resume content you upload and the documents we generate for you.
              By using the App, you grant us a limited license to process your content solely to provide
              the service. We do not use your content to train AI models or share it with third parties
              beyond what is described in our Privacy Policy.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-gray-900 mb-3">7. Disclaimer of Warranties</h2>
            <p>
              The App is provided &ldquo;as is&rdquo; without warranties of any kind, express or implied. We do not
              warrant that the App will be error-free, uninterrupted, or that AI-generated content will
              be accurate, complete, or suitable for any particular purpose. Use of AI-generated content
              in job applications is at your own discretion and risk.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-gray-900 mb-3">8. Limitation of Liability</h2>
            <p>
              To the maximum extent permitted by law, Mitchell Strategic Solutions LLC shall not be
              liable for any indirect, incidental, special, or consequential damages arising from your
              use of the App, including but not limited to loss of employment opportunities or reliance
              on AI-generated content.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-gray-900 mb-3">9. Changes to These Terms</h2>
            <p>
              We may update these Terms from time to time. Continued use of the App after changes
              are posted constitutes acceptance of the revised Terms.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-gray-900 mb-3">10. Governing Law</h2>
            <p>
              These Terms are governed by the laws of the United States. Any disputes shall be resolved
              in the jurisdiction where Mitchell Strategic Solutions LLC is registered.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-gray-900 mb-3">11. Contact</h2>
            <p>
              Questions about these Terms? Contact us at{" "}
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
