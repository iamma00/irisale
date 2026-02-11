import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Card, CardBody } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { BookOpen, Mail, Upload, Heart, CheckCircle } from "lucide-react";
import Link from "next/link";

export const metadata = {
  title: "Contribute Books | Irisale",
  description:
    "Help us grow our Islamic library by contributing books and resources",
};

export default function ContributePage() {
  return (
    <>
      {/* Header */}
      <Section className="border-b border-border bg-gradient-to-b from-jade/5 to-transparent">
        <Container>
          <div className="flex items-center gap-3 mb-4">
            <Heart size={40} className="text-jade" />
            <h1 className="font-serif text-4xl font-bold text-text">
              Contribute to Irisale
            </h1>
          </div>
          <p className="text-text-secondary text-lg max-w-3xl">
            Help us expand our digital Islamic library by sharing books,
            magazines, and audiobooks that others can benefit from.
          </p>
          <div className="mt-6">
            <Badge variant="jade" size="lg">
              جزاک اللہ خیر - May Allah reward you
            </Badge>
          </div>
        </Container>
      </Section>

      {/* Introduction */}
      <Section>
        <Container>
          <div className="max-w-3xl mx-auto">
            <div className="prose dark:prose-invert space-y-6">
              <div className="bg-gradient-to-br from-jade/10 to-jade/5 border border-jade/20 rounded-xl p-6">
                <h2 className="font-serif text-2xl font-bold text-text mb-4 flex items-center gap-3">
                  <span className="text-3xl">السلام علیکم و رحمت اللہ</span>
                </h2>
                <p className="text-text leading-relaxed mb-4">
                  We are collecting books on Seerat-un-Nabi (Biography of the
                  Prophet Muhammad ﷺ), Islamic magazines, and other Islamic
                  literature for the benefit of the Muslim community worldwide.
                  We continuously add new books to this website.
                </p>
                <p className="text-text leading-relaxed">
                  If you have a book on Seerat or Islamic literature that is not
                  available on this website and you would like to contribute it,
                  please send it to our email address below.
                </p>
              </div>
            </div>
          </div>
        </Container>
      </Section>

      {/* Contribution Methods */}
      <Section variant="alternate">
        <Container>
          <h2 className="font-serif text-3xl font-bold text-text mb-8 text-center">
            How to Contribute
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {/* Email Contribution */}
            <Card className="hover:shadow-lg transition-all border-l-4 border-jade">
              <CardBody className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="p-3 rounded-xl bg-jade/10">
                    <Mail className="text-jade" size={28} />
                  </div>
                  <h3 className="font-serif text-xl font-bold text-text">
                    Email Books
                  </h3>
                </div>
                <p className="text-text-secondary leading-relaxed">
                  Send your PDF books, magazines, or digital content to our
                  dedicated email address.
                </p>
                <div className="bg-surface border border-border rounded-lg p-4">
                  <p className="text-sm text-muted mb-2">Send to:</p>
                  <a
                    href="mailto:to.irisale@gmail.com"
                    className="text-jade font-mono text-sm hover:underline font-semibold"
                  >
                    to.irisale@gmail.com
                  </a>
                </div>
                <Badge variant="jade">Primary Method</Badge>
              </CardBody>
            </Card>

            {/* Upload Portal */}
            <Card className="hover:shadow-lg transition-all border-l-4 border-ruby">
              <CardBody className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="p-3 rounded-xl bg-ruby/10">
                    <Upload className="text-ruby" size={28} />
                  </div>
                  <h3 className="font-serif text-xl font-bold text-text">
                    Direct Upload
                  </h3>
                </div>
                <p className="text-text-secondary leading-relaxed">
                  Use our upload portal to directly submit books with metadata
                  and descriptions.
                </p>
                <Button variant="outline" className="w-full" disabled>
                  <Upload size={16} />
                  Coming Soon
                </Button>
                <Badge variant="ruby">Future Feature</Badge>
              </CardBody>
            </Card>

            {/* Contact Form */}
            <Card className="hover:shadow-lg transition-all border-l-4 border-topaz">
              <CardBody className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="p-3 rounded-xl bg-topaz/10">
                    <BookOpen className="text-topaz" size={28} />
                  </div>
                  <h3 className="font-serif text-xl font-bold text-text">
                    Contact Us
                  </h3>
                </div>
                <p className="text-text-secondary leading-relaxed">
                  Have questions or want to discuss larger contributions? Reach
                  out to us.
                </p>
                <Link href="/contact">
                  <Button variant="outline" className="w-full">
                    Contact Form
                  </Button>
                </Link>
                <Badge variant="topaz">Get in Touch</Badge>
              </CardBody>
            </Card>
          </div>
        </Container>
      </Section>

      {/* What We Accept */}
      <Section>
        <Container>
          <div className="max-w-4xl mx-auto">
            <h2 className="font-serif text-3xl font-bold text-text mb-6 text-center">
              What We Accept
            </h2>
            <p className="text-text-secondary text-center mb-8">
              We welcome various types of Islamic literature and media
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[
                {
                  title: "Seerat Books",
                  description:
                    "Biographies of Prophet Muhammad ﷺ in any language",
                  icon: BookOpen,
                  color: "jade",
                },
                {
                  title: "Islamic Magazines",
                  description:
                    "Monthly/quarterly Islamic periodicals and journals",
                  icon: BookOpen,
                  color: "ruby",
                },
                {
                  title: "Tafsir & Hadith",
                  description: "Quranic commentaries and hadith collections",
                  icon: BookOpen,
                  color: "topaz",
                },
                {
                  title: "Audio Lectures",
                  description: "Islamic lectures, Quran recitations, and talks",
                  icon: BookOpen,
                  color: "amethyst",
                },
              ].map((item) => (
                <Card
                  key={item.title}
                  className="hover:shadow-md transition-all"
                >
                  <CardBody className="flex items-start gap-4">
                    <div className={`p-3 rounded-lg bg-${item.color}/10`}>
                      <item.icon className={`text-${item.color}`} size={24} />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-text mb-2">
                        {item.title}
                      </h3>
                      <p className="text-sm text-text-secondary">
                        {item.description}
                      </p>
                    </div>
                    <CheckCircle className={`text-${item.color}`} size={20} />
                  </CardBody>
                </Card>
              ))}
            </div>
          </div>
        </Container>
      </Section>

      {/* Requirements */}
      <Section variant="alternate">
        <Container>
          <div className="max-w-3xl mx-auto">
            <h2 className="font-serif text-3xl font-bold text-text mb-6 text-center">
              Contribution Guidelines
            </h2>

            <Card>
              <CardBody className="space-y-6">
                <div>
                  <h3 className="font-semibold text-text mb-3 flex items-center gap-2">
                    <CheckCircle className="text-jade" size={20} />
                    Book Requirements
                  </h3>
                  <ul className="space-y-2 text-text-secondary ml-7">
                    <li className="flex items-start gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-jade flex-shrink-0" />
                      <span>
                        Books should be in PDF format (preferred) or other
                        readable formats
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-jade flex-shrink-0" />
                      <span>
                        Clear scans or digital text versions are acceptable
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-jade flex-shrink-0" />
                      <span>Books should be authentic Islamic literature</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-jade flex-shrink-0" />
                      <span>
                        Include book title, author, and language information
                      </span>
                    </li>
                  </ul>
                </div>

                <div>
                  <h3 className="font-semibold text-text mb-3 flex items-center gap-2">
                    <CheckCircle className="text-ruby" size={20} />
                    Copyright Notice
                  </h3>
                  <p className="text-text-secondary ml-7">
                    Please ensure you have the right to share the content. We
                    accept books that are in the public domain, freely
                    distributable, or for which you have permission to share.
                  </p>
                </div>
              </CardBody>
            </Card>
          </div>
        </Container>
      </Section>

      {/* Thank You Section */}
      <Section>
        <Container>
          <div className="max-w-3xl mx-auto text-center space-y-6 py-12">
            <div className="inline-flex p-4 rounded-full bg-jade/10">
              <Heart className="text-jade" size={48} />
            </div>
            <h2 className="font-serif text-3xl font-bold text-text">
              Thank You for Your Contribution
            </h2>
            <p className="text-text-secondary text-lg leading-relaxed">
              If you find this website beneficial, please share it with your
              friends and family. Your contribution will help spread Islamic
              knowledge and benefit countless readers around the world.
            </p>
            <div className="text-2xl font-serif text-text">جزاک اللہ خیر</div>
            <p className="text-muted">May Allah reward you with goodness</p>

            <div className="pt-8">
              <p className="text-text-secondary mb-4">Founded by</p>
              <p className="font-semibold text-text text-lg">
                دلشاد احمد خان (Dilshad Ahmad Khan)
              </p>
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
