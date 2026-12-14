import { ArrowUpRight } from "lucide-react";
import { ContactForm } from "@/components/ContactForm";
import { TrackedLink } from "@/components/TrackedLink";
import { profile } from "@/data/profile";

interface ContactSectionProps {
  headingLevel?: "h1" | "h2";
  heading: string;
  description: string;
  location: "home_contact" | "contact_page";
  initialMessage?: string;
  subjectContext?: string;
}

export function ContactSection({
  headingLevel = "h2",
  heading,
  description,
  location,
  initialMessage,
  subjectContext,
}: ContactSectionProps) {
  const HeadingTag = headingLevel;

  return (
    <div className="grid gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
      <div className="space-y-6 lg:col-span-5">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent-text">
            Contact
          </p>
          <HeadingTag className="mt-3 font-serif text-3xl font-semibold leading-tight tracking-tight text-ink sm:text-4xl">
            {heading}
          </HeadingTag>
          <p className="mt-3 text-base leading-relaxed text-ink-muted">
            {description}
          </p>
        </div>

        <div className="space-y-2 border-t border-border pt-6 text-sm">
          {profile.email ? (
            <div>
              <TrackedLink
                href={`mailto:${profile.email}`}
                external
                eventName="Email Click"
                className="inline-flex min-h-[44px] items-center font-medium text-accent-text underline underline-offset-4 hover:text-accent-hover"
              >
                {profile.email}
              </TrackedLink>
            </div>
          ) : null}

          <div>
            <TrackedLink
              href={profile.linkedinUrl}
              external
              eventName="LinkedIn Click"
              eventProps={{ location }}
              className="inline-flex min-h-[44px] items-center gap-1.5 font-medium text-accent-text underline underline-offset-4 hover:text-accent-hover"
            >
              <span>Connect on LinkedIn</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </TrackedLink>
          </div>
        </div>
      </div>

      <div className="lg:col-span-7">
        <ContactForm
          initialMessage={initialMessage}
          subjectContext={subjectContext}
        />
      </div>
    </div>
  );
}
