import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Get in touch with the Irisale team. Reach out for book contributions, feedback, or general inquiries.",
  openGraph: {
    title: "Contact Us | Irisale",
    description:
      "Have a question or want to contribute a book? We'd love to hear from you.",
  },
};

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
