"use client";

import { useState } from "react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Section } from "@/components/ui/Section";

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
    // TODO: Handle form submission
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
    setFormData({ name: "", email: "", subject: "", message: "" });
  };

  return (
    <>
      <Section className="border-b border-border">
        <Container>
          <h1 className="font-serif text-4xl font-bold text-text mb-4">
            Contact Us
          </h1>
          <p className="text-muted text-lg">We'd love to hear from you</p>
        </Container>
      </Section>

      <Section>
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Contact Info */}
            <div className="space-y-8">
              <div>
                <h3 className="font-semibold text-text mb-2">Email</h3>
                <a
                  href="mailto:to.irisale@gmail.com"
                  className="text-primary hover:underline"
                >
                  to.irisale@gmail.com
                </a>
                <p className="text-sm text-muted mt-2">
                  For book contributions and general inquiries
                </p>
              </div>
              <div>
                <h3 className="font-semibold text-text mb-2">
                  Contribute Books
                </h3>
                <p className="text-muted mb-2">
                  Have a book to share? Help us grow our library!
                </p>
                <a
                  href="/contribute"
                  className="text-primary hover:underline font-medium"
                >
                  Contribution Guidelines →
                </a>
              </div>
              <div>
                <h3 className="font-semibold text-text mb-2">Follow Us</h3>
                <div className="space-y-2">
                  <a href="#" className="block text-primary hover:underline">
                    Twitter
                  </a>
                  <a href="#" className="block text-primary hover:underline">
                    Facebook
                  </a>
                  <a href="#" className="block text-primary hover:underline">
                    Instagram
                  </a>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-2">
              {submitted && (
                <div className="mb-6 p-4 bg-success/10 border border-success rounded-lg text-success">
                  Thank you for your message! We'll get back to you soon.
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-text mb-2">
                    Name
                  </label>
                  <Input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-text mb-2">
                    Email
                  </label>
                  <Input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-text mb-2">
                    Subject
                  </label>
                  <Input
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-text mb-2">
                    Message
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={6}
                    className="w-full px-4 py-2 rounded-lg border border-border bg-surface text-text placeholder:text-muted transition-all duration-base focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                  />
                </div>

                <Button type="submit" size="lg">
                  Send Message
                </Button>
              </form>
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
