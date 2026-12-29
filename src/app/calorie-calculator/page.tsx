import { EnquiryDialog } from "@/components/enquiry/EnquiryDialog";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { CalculatorDisclaimer } from "@/components/tools/CalculatorDisclaimer";
import { CaloriePanel } from "@/components/tools/panels/CaloriePanel";
import { MacroPanel } from "@/components/tools/panels/MacroPanel";
import { ProfileBar } from "@/components/tools/ProfileBar";
import {
  Button,
  Eyebrow,
  Heading,
  Section,
  WhatsAppIcon,
} from "@/components/ui";
import { WhatsAppFab } from "@/components/WhatsAppFab";
import { waLink } from "@/config/site";
import { pageMetadata } from "@/lib/pageMetadata";

const whatsappMessage =
  "Hi Vijay, I used your calorie calculator. I'd like help turning it into a meal plan.";

export const metadata = pageMetadata({
  title: "Calorie and Protein Calculator",
  description:
    "Free calorie and protein calculator. Enter your age, height and weight to get a daily target for fat loss, maintenance or muscle gain. No sign-up.",
  path: "/calorie-calculator/",
});

export default function CalorieCalculatorPage() {
  return (
    <>
      <Header />

      <main>
        <Section tone="panel">
          <div className="pt-16 sm:pt-12">
            <Eyebrow>Free tools</Eyebrow>
            <h1 className="display text-[clamp(2.5rem,7vw,5.5rem)] text-balance">
              How much should you eat?
            </h1>
          </div>

          <div className="mt-10 sm:mt-14">
            <ProfileBar />
          </div>

          <div className="mt-10 grid items-start gap-6 lg:grid-cols-2">
            <div className="min-w-0 bg-ink-900 p-6 sm:p-8">
              <h2 className="display mb-7 text-2xl text-bone-50 sm:text-3xl">
                Daily calorie target
              </h2>
              <CaloriePanel />
            </div>
            <div className="min-w-0 bg-ink-900 p-6 sm:p-8">
              <h2 className="display mb-7 text-2xl text-bone-50 sm:text-3xl">
                Protein, carbs and fat
              </h2>
              <MacroPanel />
            </div>
          </div>

          <div className="mt-12 border-t border-bone-50/12 pt-10 sm:mt-16 sm:pt-14">
            <Heading className="max-w-3xl">
              Want help turning this into dosa, rice and dinner?
            </Heading>
            <Button
              href={waLink(whatsappMessage)}
              target="_blank"
              rel="noopener noreferrer"
              size="lg"
              className="mt-8 w-full sm:w-auto"
            >
              <WhatsAppIcon />
              Ask Vijay on WhatsApp
            </Button>
          </div>

          <CalculatorDisclaimer className="mt-10" />
        </Section>
      </main>

      <Footer />
      <WhatsAppFab />
      <EnquiryDialog />
    </>
  );
}
