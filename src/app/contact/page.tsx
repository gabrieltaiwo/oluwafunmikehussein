import type { Metadata } from "next";
import { ContactSection } from "@/components/ContactSection";
import { profile } from "@/data/profile";

export const metadata: Metadata = {
  title: "Contact",
  description: `Contact ${profile.displayName} for corporate governance advisory, board briefings, or to request a professional profile.`,
};

interface ContactPageProps {
  searchParams: Promise<{ intent?: string; topic?: string }>;
}

export default async function ContactPage({ searchParams }: ContactPageProps) {
  const resolved = await searchParams;

  let subjectContext: string | undefined;
  let initialMessage: string | undefined;

  if (resolved.intent === "profile") {
    subjectContext = "Profile request";
    initialMessage =
      "Please share a copy of Olufunke Hussain's full professional profile.";
  } else if (resolved.intent === "briefing") {
    subjectContext = resolved.topic
      ? `Briefing: ${resolved.topic}`
      : "Briefing request";
    initialMessage = resolved.topic
      ? `I would like to request a board or leadership briefing on: ${resolved.topic}.`
      : "I would like to request a corporate governance briefing.";
  }

  return (
    <div className="fade-in mx-auto max-w-6xl px-5 py-12 sm:px-8 sm:py-20">
      <ContactSection
        headingLevel="h1"
        heading="Get in touch"
        description="For board governance enquiries, leadership briefings, or to request a full professional profile."
        location="contact_page"
        initialMessage={initialMessage}
        subjectContext={subjectContext}
      />
    </div>
  );
}
