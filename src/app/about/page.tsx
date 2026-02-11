import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";
import { Check } from "lucide-react";
import Link from "next/link";

export const metadata = {
  title: "About Irisale | Islamic Digital Library",
  description:
    "Learn about Irisale 2.0, our mission to preserve and share Islamic knowledge.",
};

export default function AboutPage() {
  return (
    <>
      <Section className="border-b border-border">
        <Container>
          <h1 className="font-serif text-4xl font-bold text-text mb-4">
            About Irisale 2.0
          </h1>
          <p className="text-muted text-lg">
            Preserving Islamic Knowledge for the Digital Age
          </p>
        </Container>
      </Section>

      <Section>
        <Container>
          <div className="max-w-3xl space-y-8">
            <div>
              <h2 className="font-serif text-2xl font-bold text-text mb-4">
                Our Mission
              </h2>
              <p className="text-text leading-relaxed">
                Irisale 2.0 is dedicated to making Islamic knowledge accessible
                to everyone, everywhere. We believe that the preservation and
                dissemination of Islamic scholarship is crucial for the modern
                world. Our platform provides a comprehensive digital library of
                books and audiobooks, carefully curated to serve students,
                scholars, and seekers of knowledge.
              </p>
            </div>

            <div>
              <h2 className="font-serif text-2xl font-bold text-text mb-4">
                What We Offer
              </h2>
              <ul className="space-y-3 text-text">
                <li className="flex items-start gap-3">
                  <Check
                    size={20}
                    className="text-primary flex-shrink-0 mt-0.5"
                  />
                  <span>Extensive collection of Islamic books and texts</span>
                </li>
                <li className="flex items-start gap-3">
                  <Check
                    size={20}
                    className="text-primary flex-shrink-0 mt-0.5"
                  />
                  <span>
                    High-quality audiobook recordings with professional
                    narration
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <Check
                    size={20}
                    className="text-primary flex-shrink-0 mt-0.5"
                  />
                  <span>Multi-language support for global accessibility</span>
                </li>
                <li className="flex items-start gap-3">
                  <Check
                    size={20}
                    className="text-primary flex-shrink-0 mt-0.5"
                  />
                  <span>Advanced search and filtering capabilities</span>
                </li>
                <li className="flex items-start gap-3">
                  <Check
                    size={20}
                    className="text-primary flex-shrink-0 mt-0.5"
                  />
                  <span>Secular and academic approach to Islamic studies</span>
                </li>
                <li className="flex items-start gap-3">
                  <Check
                    size={20}
                    className="text-primary flex-shrink-0 mt-0.5"
                  />
                  <span>Continuous expansion of our digital collection</span>
                </li>
              </ul>
            </div>

            <div>
              <h2 className="font-serif text-2xl font-bold text-text mb-4">
                Our Values
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div>
                  <h3 className="font-semibold text-text mb-2">Knowledge</h3>
                  <p className="text-muted">
                    Providing access to authentic Islamic knowledge and
                    scholarship.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-text mb-2">
                    Accessibility
                  </h3>
                  <p className="text-muted">
                    Making learning easy and affordable for everyone globally.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-text mb-2">Quality</h3>
                  <p className="text-muted">
                    Ensuring high standards in content curation and
                    presentation.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-primary/10 dark:bg-primary/20 rounded-lg p-6">
              <h2 className="font-serif text-2xl font-bold text-text mb-4">
                Get Involved
              </h2>
              <p className="text-muted mb-6">
                We're always looking for scholars, contributors, and partners
                who share our vision of preserving and sharing Islamic
                knowledge. If you'd like to contribute content or collaborate
                with us, we'd love to hear from you.
              </p>
              <Link href="/contact">
                <Button>Get In Touch</Button>
              </Link>
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
