/**
 * The three service pages people can land on from Google.
 * Each one takes its inclusions from the matching entry in `services`
 * (site.ts); the search text, headline and FAQs live here.
 */
export type LandingPage = {
  slug: string;
  serviceId: "online-coaching" | "post-rehab-strength" | "nutrition-guidance";
  /** Text of the footer link to this page. */
  linkLabel: string;
  title: string;
  description: string;
  h1: string;
  intro: string;
  whatsappMessage: string;
  faqs: { q: string; a: string }[];
};

export const landingPages: LandingPage[] = [
  {
    slug: "online-personal-trainer-chennai",
    serviceId: "online-coaching",
    linkLabel: "Online personal training",
    title: "Online Personal Trainer in Chennai",
    description:
      "Live one-on-one online training from Chennai. Choose 2, 3 or 5 sessions a week, with form correction and a plan built for your home or gym.",
    h1: "Your personal trainer, live on video",
    intro:
      "Train one-on-one with Vijay over video call, at home or in your gym. He corrects your form live and adjusts your plan as you progress.",
    whatsappMessage:
      "Hi Vijay, I saw your online personal training page. I'd like to know more.",
    faqs: [
      {
        q: "Do I need gym equipment?",
        a: "No. Your training is adapted to your home, your gym or the equipment you have.",
      },
      {
        q: "How many sessions will I get each week?",
        a: "You can choose 2, 3 or 5 one-on-one sessions a week, depending on your plan.",
      },
    ],
  },
  {
    slug: "post-rehab-strength-coaching",
    serviceId: "post-rehab-strength",
    linkLabel: "Post-rehab strength",
    title: "Strength Coaching After Physiotherapy",
    description:
      "Finished physio but not ready for the gym? Structured online strength coaching to help you return to training with confidence.",
    h1: "Physio is done. Now build the strength.",
    intro:
      "Many people finish physiotherapy and still don't trust the injured area. This coaching rebuilds strength step by step, once your doctor or physio has cleared you to exercise.",
    whatsappMessage:
      "Hi Vijay, I saw your post-rehab strength page. I've finished physio and would like to know more.",
    faqs: [
      {
        q: "Can I start while I'm still in physiotherapy?",
        a: "Coaching starts after your initial rehabilitation and once your healthcare professional has cleared you to exercise.",
      },
      {
        q: "Does this replace physiotherapy?",
        a: "No. If you need more assessment or treatment, you'll be advised to see your physiotherapist or doctor.",
      },
    ],
  },
  {
    slug: "indian-food-fat-loss-coaching",
    serviceId: "nutrition-guidance",
    linkLabel: "Fat loss with Indian food",
    title: "Fat Loss Coaching with Indian Food",
    description:
      "Fat loss coaching built around rice, dosa, idli and home-cooked food. Practical portions, protein guidance and training support.",
    h1: "Lose fat without giving up rice",
    intro:
      "You don't need a foreign diet chart. Vijay works with the food already in your kitchen and adjusts portions, protein and training to your goal.",
    whatsappMessage:
      "Hi Vijay, I saw your fat loss with Indian food page. I'd like to know more.",
    faqs: [
      {
        q: "Do I have to stop eating rice?",
        a: "No. Rice, dosa, idli and home-cooked meals can all fit. The focus is on portions and protein.",
      },
      {
        q: "Do you guarantee weight loss?",
        a: "No coach can honestly guarantee a specific result. Progress depends on consistency, food, sleep and your starting point.",
      },
    ],
  },
];

export function getLandingPage(slug: string): LandingPage | undefined {
  return landingPages.find((page) => page.slug === slug);
}
