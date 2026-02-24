"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod/v4";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";
import { Card, CardBody } from "@/components/ui/Card";
import { M3Snackbar } from "@/components/ui/M3Overlay";
import { M3Divider } from "@/components/ui/M3Components";
import { Breadcrumbs } from "@/components/shared/Breadcrumbs";
import { Mail, MessageSquare, Users, Sparkles } from "lucide-react";

const contactSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters").max(100),
  email: z.email("Please enter a valid email address"),
  subject: z.string().min(3, "Subject must be at least 3 characters").max(200),
  message: z
    .string()
    .min(10, "Message must be at least 10 characters")
    .max(2000),
});

type ContactFormData = z.infer<typeof contactSchema>;

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<ContactFormData>();

  const onSubmit = (data: ContactFormData) => {
    // Validate with zod
    const result = contactSchema.safeParse(data);
    if (!result.success) return;

    // Simulate submit
    setSubmitted(true);
    reset();
  };

  return (
    <>
      {/* Header — Jade gradient */}
      <section className="relative overflow-hidden py-16 bg-gradient-to-br from-[#1a5a52] via-[#2b8a7e] to-[#1a5a52] text-white">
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
          <Breadcrumbs className="mb-6" />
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
                    <h3 className="font-semibold text-text">
                      Contribute Books
                    </h3>
                  </div>
                  <p className="text-muted text-sm">
                    Have a book to share? Help us grow our library!
                  </p>
                  <a
                    href="/contribute"
                    className="text-primary hover:underline font-medium text-sm"
                  >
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
                      <a
                        key={s}
                        href="#"
                        className="px-3 py-1.5 rounded-full bg-surface-container-high text-sm text-text hover:bg-primary/10 transition-colors"
                      >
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
                  <form
                    onSubmit={handleSubmit(onSubmit)}
                    className="space-y-6"
                    noValidate
                  >
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="name"
                          className="block text-sm font-medium text-text mb-1.5"
                        >
                          Name <span className="text-ruby">*</span>
                        </label>
                        <input
                          id="name"
                          {...register("name", {
                            required: "Name is required",
                            minLength: {
                              value: 2,
                              message: "At least 2 characters",
                            },
                          })}
                          className={`w-full px-4 py-3 rounded-xl border bg-surface text-text placeholder:text-muted outline-none transition-colors focus:ring-2 focus:ring-jade/40 focus:border-jade ${errors.name ? "border-ruby" : "border-border"}`}
                          placeholder="Your name"
                        />
                        {errors.name && (
                          <p className="mt-1 text-xs text-ruby">
                            {errors.name.message}
                          </p>
                        )}
                      </div>
                      <div>
                        <label
                          htmlFor="email"
                          className="block text-sm font-medium text-text mb-1.5"
                        >
                          Email <span className="text-ruby">*</span>
                        </label>
                        <input
                          id="email"
                          type="email"
                          {...register("email", {
                            required: "Email is required",
                            pattern: {
                              value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                              message: "Invalid email address",
                            },
                          })}
                          className={`w-full px-4 py-3 rounded-xl border bg-surface text-text placeholder:text-muted outline-none transition-colors focus:ring-2 focus:ring-jade/40 focus:border-jade ${errors.email ? "border-ruby" : "border-border"}`}
                          placeholder="you@example.com"
                        />
                        {errors.email && (
                          <p className="mt-1 text-xs text-ruby">
                            {errors.email.message}
                          </p>
                        )}
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="subject"
                        className="block text-sm font-medium text-text mb-1.5"
                      >
                        Subject <span className="text-ruby">*</span>
                      </label>
                      <input
                        id="subject"
                        {...register("subject", {
                          required: "Subject is required",
                          minLength: {
                            value: 3,
                            message: "At least 3 characters",
                          },
                        })}
                        className={`w-full px-4 py-3 rounded-xl border bg-surface text-text placeholder:text-muted outline-none transition-colors focus:ring-2 focus:ring-jade/40 focus:border-jade ${errors.subject ? "border-ruby" : "border-border"}`}
                        placeholder="How can we help?"
                      />
                      {errors.subject && (
                        <p className="mt-1 text-xs text-ruby">
                          {errors.subject.message}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="message"
                        className="block text-sm font-medium text-text mb-1.5"
                      >
                        Message <span className="text-ruby">*</span>
                      </label>
                      <textarea
                        id="message"
                        rows={5}
                        {...register("message", {
                          required: "Message is required",
                          minLength: {
                            value: 10,
                            message: "At least 10 characters",
                          },
                        })}
                        className={`w-full px-4 py-3 rounded-xl border bg-surface text-text placeholder:text-muted outline-none transition-colors focus:ring-2 focus:ring-jade/40 focus:border-jade resize-y ${errors.message ? "border-ruby" : "border-border"}`}
                        placeholder="Tell us more..."
                      />
                      {errors.message && (
                        <p className="mt-1 text-xs text-ruby">
                          {errors.message.message}
                        </p>
                      )}
                    </div>

                    <Button
                      type="submit"
                      variant="jade"
                      size="lg"
                      disabled={isSubmitting}
                    >
                      <Mail className="w-5 h-5 mr-2" />
                      {isSubmitting ? "Sending..." : "Send Message"}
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
