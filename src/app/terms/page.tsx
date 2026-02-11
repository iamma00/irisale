import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";

export default function TermsPage() {
  return (
    <>
      {/* Header */}
      <Section className="border-b border-border bg-gradient-to-b from-primary/5 to-transparent">
        <Container>
          <h1 className="font-serif text-4xl font-bold text-text mb-4">
            Terms of Service
          </h1>
          <p className="text-text-secondary">
            Last updated: {new Date().toLocaleDateString()}
          </p>
        </Container>
      </Section>

      {/* Content */}
      <Section>
        <Container className="max-w-4xl">
          <div className="space-y-8 prose dark:prose-invert">
            <section>
              <h2 className="font-serif text-2xl font-bold text-text mb-4">
                1. Agreement to Terms
              </h2>
              <p className="text-text-secondary leading-relaxed">
                By accessing and using the Irisale website and services, you
                accept and agree to be bound by the terms and provision of this
                agreement. If you do not agree to abide by the above, please do
                not use this service.
              </p>
            </section>

            <section>
              <h2 className="font-serif text-2xl font-bold text-text mb-4">
                2. License to Use
              </h2>
              <p className="text-text-secondary leading-relaxed">
                Subject to this agreement, we grant you a limited,
                non-exclusive, and non-transferable license to use the website
                solely for viewing and interacting with the content. This
                license does not include:
              </p>
              <ul className="text-text-secondary space-y-2 ml-6 list-disc mt-4">
                <li>The right to modify, adapt, or translate the site</li>
                <li>
                  The right to reverse engineer or decompile any portion of the
                  site
                </li>
                <li>The right to copy or distribute any content</li>
                <li>
                  The right to use the site for commercial purposes without
                  consent
                </li>
              </ul>
            </section>

            <section>
              <h2 className="font-serif text-2xl font-bold text-text mb-4">
                3. Disclaimer of Warranties
              </h2>
              <p className="text-text-secondary leading-relaxed">
                This website and its content are provided on an &quot;as
                is&quot; basis without warranties of any kind, either implied or
                expressed. We do not warrant that the website will be
                uninterrupted or error-free, that defects will be corrected, or
                that the website is free of viruses or other harmful components.
              </p>
            </section>

            <section>
              <h2 className="font-serif text-2xl font-bold text-text mb-4">
                4. Limitation of Liability
              </h2>
              <p className="text-text-secondary leading-relaxed">
                In no event shall Irisale be liable for any indirect,
                incidental, special, consequential, or punitive damages
                resulting from your use of or inability to use the website or
                content, even if we have been advised of the possibility of such
                damages.
              </p>
            </section>

            <section>
              <h2 className="font-serif text-2xl font-bold text-text mb-4">
                5. User Content
              </h2>
              <p className="text-text-secondary leading-relaxed">
                You retain all rights to any content you submit, post, or
                display on or through the website. By submitting content, you
                grant us a worldwide, non-exclusive license to use, copy,
                reproduce, process, adapt, modify, publish, and distribute such
                content for the purpose of providing and improving our services.
              </p>
            </section>

            <section>
              <h2 className="font-serif text-2xl font-bold text-text mb-4">
                6. Intellectual Property Rights
              </h2>
              <p className="text-text-secondary leading-relaxed">
                All content on the website, including but not limited to text,
                graphics, logos, images, and software, is the property of
                Irisale or its content suppliers and is protected by
                international copyright laws.
              </p>
            </section>

            <section>
              <h2 className="font-serif text-2xl font-bold text-text mb-4">
                7. Changes to Terms
              </h2>
              <p className="text-text-secondary leading-relaxed">
                We reserve the right to modify these terms at any time. Changes
                will be effective immediately upon posting to the website. Your
                continued use of the website following the posting of revised
                terms means that you accept and agree to the changes.
              </p>
            </section>

            <section>
              <h2 className="font-serif text-2xl font-bold text-text mb-4">
                8. Contact Information
              </h2>
              <p className="text-text-secondary leading-relaxed">
                If you have any questions about these Terms of Service, please
                contact us at legal@irisale.com
              </p>
            </section>
          </div>
        </Container>
      </Section>
    </>
  );
}
