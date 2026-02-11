import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";

export default function PrivacyPage() {
  return (
    <>
      {/* Header */}
      <Section className="border-b border-border bg-gradient-to-b from-primary/5 to-transparent">
        <Container>
          <h1 className="font-serif text-4xl font-bold text-text mb-4">
            Privacy Policy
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
                1. Introduction
              </h2>
              <p className="text-text-secondary leading-relaxed">
                Irisale (&quot;we&quot;, &quot;our&quot;, or &quot;us&quot;)
                operates the website. This page informs you of our policies
                regarding the collection, use, and disclosure of personal data
                when you use our service and the choices you have associated
                with that data.
              </p>
            </section>

            <section>
              <h2 className="font-serif text-2xl font-bold text-text mb-4">
                2. Information Collection and Use
              </h2>
              <p className="text-text-secondary leading-relaxed mb-4">
                We collect several different types of information for various
                purposes to provide and improve our service to you.
              </p>
              <ul className="text-text-secondary space-y-2 ml-6 list-disc">
                <li>
                  Personal Data: Such as name, email address, and usage
                  information
                </li>
                <li>
                  Device Information: Browser type, IP address, and device
                  information
                </li>
                <li>
                  Usage Data: Pages visited, time spent, and interactions with
                  content
                </li>
              </ul>
            </section>

            <section>
              <h2 className="font-serif text-2xl font-bold text-text mb-4">
                3. Use of Data
              </h2>
              <p className="text-text-secondary leading-relaxed">
                We use the collected data for various purposes:
              </p>
              <ul className="text-text-secondary space-y-2 ml-6 list-disc mt-4">
                <li>To provide and maintain our service</li>
                <li>To notify you about changes to our service</li>
                <li>To allow you to participate in interactive features</li>
                <li>To provide customer care and support</li>
                <li>
                  To gather analysis or valuable information to improve our
                  service
                </li>
                <li>To monitor the usage of our service</li>
              </ul>
            </section>

            <section>
              <h2 className="font-serif text-2xl font-bold text-text mb-4">
                4. Security of Data
              </h2>
              <p className="text-text-secondary leading-relaxed">
                The security of your data is important to us but remember that
                no method of transmission over the Internet or method of
                electronic storage is 100% secure. While we strive to use
                commercially acceptable means to protect your personal data, we
                cannot guarantee its absolute security.
              </p>
            </section>

            <section>
              <h2 className="font-serif text-2xl font-bold text-text mb-4">
                5. Changes to This Privacy Policy
              </h2>
              <p className="text-text-secondary leading-relaxed">
                We may update our Privacy Policy from time to time. We will
                notify you of any changes by posting the new Privacy Policy on
                this page and updating the &quot;Last updated&quot; date at the
                top of this Privacy Policy.
              </p>
            </section>

            <section>
              <h2 className="font-serif text-2xl font-bold text-text mb-4">
                6. Contact Us
              </h2>
              <p className="text-text-secondary leading-relaxed">
                If you have any questions about this Privacy Policy, please
                contact us at privacy@irisale.com
              </p>
            </section>
          </div>
        </Container>
      </Section>
    </>
  );
}
