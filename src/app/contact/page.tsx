"use client";

import { useState } from "react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";
import { Card, CardBody } from "@/components/ui/Card";
import { M3TextField, M3TextArea } from "@/components/ui/M3Inputs";
import { M3Snackbar } from "@/components/ui/M3Overlay";
import { M3Divider } from "@/components/ui/M3Components";
import { Mail, MessageSquare, Users, Sparkles } from "lucide-react";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
    setFormData({ name: "", email: "", subject: "", message: "" });
  };

  return (
    <>
      {/* Header — Jade gradient */}
      <section className="relative overflow-hidden py-16 bg-gradient-to-br from-[#1a5a52] via-[#2b8a7e] to-[#1a5a52] text-white">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-8 left-[10%] w-2 h-2 bg-white/20 rounded-full animate-float" />
          <div className="absolute bottom-12 right-[20%] w-1.5 h-1.5 bg-white/15 rounded-full animate-float" style={{ animationDelay: "1s" }} />
        </div>
        <Container>
          <div className="relative z-10 space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/15 backdrop-blur-md text-sm font-medium">
              <Sparkles className="size-4" />
              Get in Touch
            </div>
            <h1 className="font-serif text-4xl font-bold drop-shadow-lg">
              Contact Us
            </h1>
            <p className="text-white/80">We&apos;d love to hear from you</p>
          </div>
        </Container>
      </section>

      <Section>
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Contact Info — M3 Cards */}
            <div className="space-y-6">
              <Card cardVariant="filled" className="overflow-hidden">
                <CardBody className="space-y-3">
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 rounded-xl bg-jade/10">
                      <Mail className="text-jade" size={24} />
                    </div>
                    <h3 className="font-semibold text-text">Email</h3>
                  </div>
                  <a
                    href="mailto:to.irisale@gmail.com"
                    className="text-primary hover:underline block"
                  >
                    to.irisale@gmail.com
                  </a>
                  <p className="text-sm text-muted">
                    For book contributions and general inquiries
                  </p>
                </CardBody>
              </Card>

              <Card cardVariant="filled" className="overflow-hidden">
                <CardBody className="space-y-3">
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 rounded-xl bg-emerald/10">
                      <MessageSquare className="text-emerald" size={24} />
                    </div>
                    <h3 className="font-semibold text-text">Contribute Books</h3>
                  </div>
                  <p className="text-muted text-sm">
                    Have a book to share? Help us grow our library!
                  </p>
                  <a href="/contribute" className="text-primary hover:underline font-medium text-sm">
                    Contribution Guidelines →
                  </a>
                </CardBody>
              </Card>

              <Card cardVariant="filled" className="overflow-hidden">
                <CardBody className="space-y-3">
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 rounded-xl bg-sapphire/10">
                      <Users className="text-sapphire" size={24} />
                    </div>
                    <h3 className="font-semibold text-text">Follow Us</h3>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {["Twitter", "Facebook", "Instagram"].map((s) => (
                      <a key={s} href="#" className="px-3 py-1.5 rounded-full bg-surface-container-high text-sm text-text hover:bg-primary/10 transition-colors">
                        {s}
                      </a>
                    ))}
                  </div>
                </CardBody>
              </Card>
            </div>

            {/* Contact Form — M3 Inputs */}
            <div className="lg:col-span-2">
              <Card cardVariant="outlined" className="overflow-hidden">
                <CardBody className="p-6 lg:p-8">
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <M3TextField
                        label="Name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        variant="outlined"
                        gemstone="jade"
                        required
                      />
                      <M3TextField
                        label="Email"
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleChange}
                        variant="outlined"
                        gemstone="jade"
                        required
                      />
                    </div>

                    <M3TextField
                      label="Subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      variant="outlined"
                      gemstone="jade"
                      required
                    />

                    <M3TextArea
                      label="Message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      variant="outlined"
                      gemstone="jade"
                      required
                    />

                    <Button type="submit" variant="jade" size="lg">
                      <Mail className="w-5 h-5 mr-2" />
                      Send Message
                    </Button>
                  </form>
                </CardBody>
              </Card>
            </div>
          </div>
        </Container>
      </Section>

      {/* M3 Snackbar for form submission feedback */}
      <M3Snackbar
        message="Thank you for your message! We'll get back to you soon."
        open={submitted}
        onClose={() => setSubmitted(false)}
        variant="success"
        duration={4000}
      />
    </>
  );
}
