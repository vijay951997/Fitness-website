import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Disclaimer } from "@/components/Disclaimer";
import { EnquiryDialog } from "@/components/enquiry/EnquiryDialog";
import { Faq } from "@/components/Faq";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Plans } from "@/components/Plans";
import { Testimonials } from "@/components/Testimonials";
import {
  Button,
  CheckIcon,
  Eyebrow,
  Heading,
  Lede,
  Section,
  WhatsAppIcon,
} from "@/components/ui";
import { WhatsAppFab } from "@/components/WhatsAppFab";
import { getLandingPage, landingPages } from "@/config/landing";
import { services, waLink } from "@/config/site";
import { pageMetadata } from "@/lib/pageMetadata";

type Props = { params: Promise<{ slug: string }> };

/** Only the pages listed in landing.ts exist; anything else is a 404. */
export const dynamicParams = false;

export function generateStaticParams() {
  return landingPages.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const page = getLandingPage((await params).slug);
  if (!page) notFound();

  return pageMetadata({
    title: page.title,
    description: page.description,
    path: `/${page.slug}/`,
  });
}

export default async function ServiceLandingPage({ params }: Props) {
  const page = getLandingPage((await params).slug);
  const service = services.find((s) => s.id === page?.serviceId);
  if (!page || !service) notFound();

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: page.faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        // Static, author-controlled object — safe to inject.
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      <Header />

      <main>
        <Section className="noise">
          <div className="max-w-4xl pt-16 sm:pt-12">
            <Eyebrow>{page.linkLabel}</Eyebrow>
            <h1 className="display text-[clamp(2.5rem,7vw,5.5rem)] text-balance">
              {page.h1}
            </h1>
            <Lede className="mt-6 sm:mt-8">{page.intro}</Lede>
            <Button
              href={waLink(page.whatsappMessage)}
              target="_blank"
              rel="noopener noreferrer"
              size="lg"
              className="mt-8 w-full sm:mt-10 sm:w-auto"
            >
              <WhatsAppIcon />
              Message Vijay on WhatsApp
            </Button>
          </div>
        </Section>

        <Section tone="panel">
          <div className="grid gap-8 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <Eyebrow>What you get</Eyebrow>
              <Heading>{service.title}</Heading>
            </div>
            <div className="lg:col-span-7">
              <ul className="space-y-4">
                {service.points.map((point) => (
                  <li
                    key={point}
                    className="flex gap-3 leading-relaxed text-bone-100"
                  >
                    <CheckIcon className="mt-1.5 text-lime-400" />
                    {point}
                  </li>
                ))}
              </ul>
              <p className="mt-8 border-t border-bone-50/12 pt-6 leading-relaxed text-pretty text-bone-300">
                {service.forWhom}
              </p>
              {"disclaimer" in service && (
                <Disclaimer text={service.disclaimer} className="mt-6" />
              )}
            </div>
          </div>
        </Section>

        <Testimonials />
        <Plans />
        <Faq items={page.faqs} />
      </main>

      <Footer />
      <WhatsAppFab />
      <EnquiryDialog />
    </>
  );
}
