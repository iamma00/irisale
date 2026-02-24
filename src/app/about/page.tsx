import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";
import { Card, CardBody } from "@/components/ui/Card";
import { M3Divider } from "@/components/ui/M3Components";
import { Check, BookOpen, Globe, Award, Sparkles } from "lucide-react";
import Link from "next/link";

export const metadata = {
  title: "About Irisale | Seerat Books & Islamic Audiobooks",
  description:
    "Learn about Irisale 2.0, our mission to preserve the Prophet's legacy through Seerat books and Islamic audiobooks.",
};

export default function AboutPage() {
  return (
    <>
      {/* Header — Emerald gradient */}
      <section className="relative overflow-hidden py-16 bg-gradient-to-br from-[#06684a] via-[#0d9b6f] to-[#1a5a52] text-white">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-8 left-[10%] w-2 h-2 bg-white/20 rounded-full animate-float" />
          <div
            className="absolute bottom-12 right-[20%] w-1.5 h-1.5 bg-white/15 rounded-full animate-float"
            style={{ animationDelay: "1s" }}
          />
        </div>
        <Container>
          <div className="relative z-10 space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/15 backdrop-blur-md text-sm font-medium">
              <Sparkles className="size-4" />
              About
            </div>
            <h1 className="font-serif text-4xl font-bold drop-shadow-lg">
              About Irisale 2.0
            </h1>
            <p className="text-white/80">
              Preserving Islamic Knowledge for the Digital Age
            </p>
          </div>
        </Container>
      </section>

      <Section>
        <Container>
          <div className="max-w-3xl mx-auto space-y-8">
            <div>
              <h2 className="font-serif text-2xl font-bold text-text mb-4">
                Our Mission
              </h2>
              <p className="text-text leading-relaxed">
                Irisale 2.0 is dedicated to preserving the Prophet&apos;s ﷺ
                legacy through a curated library of Seerat books and Islamic
                audiobooks. Our platform provides PDF-readable Seerat literature
                alongside high-quality audiobooks covering Quran, Hadith,
                Islamic History, and more — carefully curated to serve students,
                scholars, and seekers of knowledge worldwide.
              </p>
            </div>

            <M3Divider />

            <div>
              <h2 className="font-serif text-2xl font-bold text-text mb-4">
                What We Offer
              </h2>
              <ul className="space-y-3 text-text">
                {[
                  "Curated Seerat books with built-in PDF reader",
                  "High-quality Islamic audiobooks across multiple genres",
                  "Multi-language support: English, Urdu, and Arabic",
                  "Advanced search and genre-based filtering",
                  "Preserving the Prophet's ﷺ legacy for the digital age",
                  "Continuous expansion of our Seerat and audiobook collection",
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <Check
                      size={20}
                      className="text-emerald flex-shrink-0 mt-0.5"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <M3Divider />

            <div>
              <h2 className="font-serif text-2xl font-bold text-text mb-6">
                Our Values
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {[
                  {
                    title: "Knowledge",
                    desc: "Providing access to authentic Islamic knowledge and scholarship.",
                    icon: BookOpen,
                    gem: "emerald",
                  },
                  {
                    title: "Accessibility",
                    desc: "Making learning easy and affordable for everyone globally.",
                    icon: Globe,
                    gem: "sapphire",
                  },
                  {
                    title: "Quality",
                    desc: "Ensuring high standards in content curation and presentation.",
                    icon: Award,
                    gem: "ruby",
                  },
                ].map((val) => (
                  <Card
                    key={val.title}
                    gemstone={val.gem as "emerald" | "sapphire" | "ruby"}
                    className="text-center"
                  >
                    <CardBody className="space-y-3 py-6">
                      <div className="mx-auto w-12 h-12 rounded-full bg-black/5 dark:bg-white/5 flex items-center justify-center">
                        <val.icon className="size-6 opacity-70" />
                      </div>
                      <h3 className="font-semibold text-text">{val.title}</h3>
                      <p className="text-sm text-muted">{val.desc}</p>
                    </CardBody>
                  </Card>
                ))}
              </div>
            </div>

            <Card gemstone="jade" className="overflow-hidden">
              <CardBody className="p-6">
                <h2 className="font-serif text-2xl font-bold text-text mb-4">
                  Get Involved
                </h2>
                <p className="text-muted mb-6">
                  We&apos;re always looking for scholars, contributors, and
                  partners who share our vision of preserving and sharing
                  Islamic knowledge.
                </p>
                <Link href="/contact">
                  <Button variant="jade">Get In Touch</Button>
                </Link>
              </CardBody>
            </Card>
          </div>
        </Container>
      </Section>
    </>
  );
}
