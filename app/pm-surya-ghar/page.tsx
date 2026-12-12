import { Reveal } from "@/components/motion/reveal";
import { ApplicationSteps } from "@/components/solar/application-steps";
import { EligibilityCheck } from "@/components/solar/eligibility-check";
import { SolarDay } from "@/components/solar/solar-day";
import { SubsidyCalculator } from "@/components/solar/subsidy-calculator";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import {
  Contact,
  ExternalLink,
  FileText,
  Home,
  Landmark,
  Phone,
} from "lucide-react";
import { Metadata } from "next";

const description =
  "PM Surya Ghar: Muft Bijli Yojana explained for homes in South 24 Parganas. Work out your rooftop solar subsidy of up to ₹78,000, check eligibility and see how to apply.";

export const metadata: Metadata = {
  title: "PM Surya Ghar Rooftop Solar Subsidy in West Bengal",
  description,
  keywords: [
    "PM Surya Ghar West Bengal",
    "PM Surya Ghar Muft Bijli Yojana",
    "rooftop solar subsidy",
    "solar panel Kulpi",
    "solar South 24 Parganas",
    "WBSEDCL net metering",
    "পিএম সূর্য ঘর যোজনা",
  ],
  alternates: { canonical: "/pm-surya-ghar" },
  openGraph: {
    title: "PM Surya Ghar: up to ₹78,000 subsidy on rooftop solar",
    description,
    url: "/pm-surya-ghar",
  },
};

const facts = [
  ["Most you can get", "₹78,000"],
  ["Made for homes using", "up to 300 units"],
  ["Approved until", "31 March 2027"],
];

const rates = [
  { size: "1 kW", use: "Up to about 100 units", amount: "₹30,000", share: 38 },
  { size: "2 kW", use: "About 100 to 200 units", amount: "₹60,000", share: 77 },
  {
    size: "3 kW",
    use: "About 200 to 300 units",
    amount: "₹78,000",
    share: 100,
  },
  {
    size: "Above 3 kW",
    use: "More than 300 units",
    amount: "₹78,000",
    share: 100,
  },
];

const documents = [
  {
    icon: FileText,
    title: "Electricity bill",
    text: "A recent one, with the consumer number readable",
  },
  {
    icon: Contact,
    title: "Identity proof",
    text: "Such as Aadhaar or voter card",
  },
  {
    icon: Home,
    title: "Proof of the house",
    text: "Papers showing you own or occupy it",
  },
  {
    icon: Landmark,
    title: "Bank details",
    text: "The account where the subsidy should be paid",
  },
];

const faqs = [
  {
    q: "Will my electricity bill really be zero?",
    a: "It can come close if your system makes as much as you use, but it depends on your usage, the weather and the fixed charges on your bill. The scheme aims at homes using up to 300 units a month. We would rather show you an honest estimate than promise zero.",
  },
  {
    q: "Do I pay first and get the subsidy later?",
    a: "Yes. You pay for the system, or take a loan for it, and the subsidy is sent to your bank account after the system is installed, inspected and commissioned.",
  },
  {
    q: "Can I get a loan?",
    a: "Yes. Public sector banks offer loans of up to ₹2 lakh without collateral under this scheme, for up to 10 years. SBI asks you to put in at least 10% of the cost yourself. Interest rates change, so check the current rate with your bank.",
  },
  {
    q: "Does solar work during a power cut?",
    a: "A standard grid-connected system switches off during a power cut, to protect people repairing the lines. If you need backup, ask about a hybrid inverter and battery. That costs more, and the subsidy does not increase for it.",
  },
  {
    q: "Is there extra money from the West Bengal government?",
    a: "News reports from July 2026 describe a state top-up of ₹5,000 per kW. The state's own scheme page did not list it when we checked in December 2026, so our calculator leaves it out. Ask your electricity office for the current position.",
  },
  {
    q: "When does the scheme end?",
    a: "It is approved up to 31 March 2027. Inspection and metering take time, so it is better to apply early.",
  },
  {
    q: "Can a housing society apply?",
    a: "Yes. Group housing societies and residents' associations get ₹18,000 per kW for shared facilities, up to 500 kW in total.",
  },
];

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map(({ q, a }) => ({
    "@type": "Question",
    name: q,
    acceptedAnswer: { "@type": "Answer", text: a },
  })),
};

const outlineOnNight =
  "border-white/50 bg-transparent text-white hover:bg-white hover:text-night";

export default function PmSuryaGharPage() {
  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <section className="bg-primary text-primary-foreground">
        <div className="container mx-auto grid gap-10 px-4 py-16 md:py-24 lg:grid-cols-[1.5fr_1fr] lg:items-end">
          <div>
            <p
              lang="bn"
              className="font-display text-2xl md:text-3xl font-semibold"
            >
              পিএম সূর্য ঘর যোজনা
            </p>
            <h1 className="mt-3 text-5xl md:text-7xl font-bold leading-[0.95]">
              Put the sun to work on your roof
            </h1>
            <p className="mt-6 max-w-2xl text-lg md:text-xl">
              Under PM Surya Ghar, the central government pays part of the cost
              of rooftop solar for your home. Here is how much you can get, who
              qualifies and how to apply.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button
                size="lg"
                asChild
                className="bg-night text-white hover:bg-night/90"
              >
                <a href="#calculator">Work out my subsidy</a>
              </Button>
              <Button
                size="lg"
                variant="outline"
                asChild
                className="border-primary-foreground/50 bg-transparent hover:bg-primary-foreground hover:text-primary"
              >
                <a href="tel:+917501177254">
                  <Phone className="mr-2 h-4 w-4" aria-hidden="true" /> Call
                  75011 77254
                </a>
              </Button>
            </div>
          </div>
          <dl className="grid gap-5 border-t-2 border-primary-foreground/30 pt-6 lg:border-l-2 lg:border-t-0 lg:pl-10 lg:pt-0">
            {facts.map(([label, value]) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd className="font-display text-3xl md:text-4xl font-bold">
                  {value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <SolarDay />

      <section id="calculator" className="scroll-mt-16 py-20 md:py-28">
        <div className="container mx-auto px-4">
          <Reveal className="mb-10 max-w-2xl">
            <h2 className="text-4xl md:text-5xl font-bold">
              How much subsidy will you get?
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Move the slider to your monthly units. The right size and subsidy
              follow.
            </p>
          </Reveal>
          <SubsidyCalculator />
        </div>
      </section>

      <section className="bg-muted/50 py-20 md:py-28">
        <div className="container mx-auto grid gap-12 px-4 lg:grid-cols-[1fr_1.6fr]">
          <Reveal from="left">
            <h2 className="text-4xl md:text-5xl font-bold">
              The rates, size by size
            </h2>
            <p className="mt-4 text-muted-foreground">
              You get ₹30,000 for each of the first two kilowatts and ₹18,000
              for the third. After that the amount stays at ₹78,000.
            </p>
          </Reveal>
          <Reveal>
            <table className="w-full text-left">
              <thead>
                <tr className="border-b-2 border-foreground text-sm">
                  <th scope="col" className="pb-3 pr-4 font-semibold">
                    System
                  </th>
                  <th scope="col" className="pb-3 pr-4 font-semibold">
                    Monthly use it suits
                  </th>
                  <th scope="col" className="pb-3 font-semibold">
                    Subsidy
                  </th>
                </tr>
              </thead>
              <tbody>
                {rates.map((r) => (
                  <tr key={r.size} className="border-b">
                    <th
                      scope="row"
                      className="py-5 pr-4 font-display text-xl md:text-2xl font-bold"
                    >
                      {r.size}
                    </th>
                    <td className="py-5 pr-4 text-muted-foreground">{r.use}</td>
                    <td className="w-1/3 py-5 font-display text-xl md:text-2xl font-bold tabular-nums">
                      {r.amount}
                      <span
                        aria-hidden="true"
                        className="mt-2 block h-1.5 rounded-full bg-primary"
                        style={{ width: `${r.share}%` }}
                      />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Reveal>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className="container mx-auto grid gap-16 px-4 lg:grid-cols-2 lg:gap-20">
          <div>
            <Reveal>
              <h2 className="text-4xl md:text-5xl font-bold">
                Do you qualify?
              </h2>
              <p className="mb-8 mt-4 text-muted-foreground">
                Tick what is true for you.
              </p>
            </Reveal>
            <EligibilityCheck />
          </div>
          <div>
            <Reveal>
              <h2 className="text-4xl md:text-5xl font-bold">
                Papers to keep ready
              </h2>
              <p className="mb-8 mt-4 text-muted-foreground">
                The portal may ask for more in some cases.
              </p>
            </Reveal>
            <ul>
              {documents.map((d, i) => (
                <li key={d.title} className="border-t last:border-b">
                  <Reveal
                    delay={i * 0.06}
                    className="flex items-center gap-5 py-5"
                  >
                    <d.icon
                      className="h-8 w-8 shrink-0"
                      strokeWidth={1.5}
                      aria-hidden="true"
                    />
                    <div>
                      <h3 className="text-xl font-semibold">{d.title}</h3>
                      <p className="text-muted-foreground">{d.text}</p>
                    </div>
                  </Reveal>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="border-t py-20 md:py-28">
        <div className="container mx-auto grid gap-12 px-4 lg:grid-cols-[1fr_1.6fr]">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <h2 className="text-4xl md:text-5xl font-bold">
              From application to subsidy
            </h2>
            <p className="mt-4 max-w-md text-muted-foreground">
              You apply on the government portal yourself. If a step is unclear,
              call us and we will talk you through it.
            </p>
            <Button size="lg" asChild className="mt-6">
              <a
                href="https://www.pmsuryaghar.gov.in"
                target="_blank"
                rel="noopener noreferrer"
              >
                Open the national portal{" "}
                <ExternalLink className="ml-2 h-4 w-4" aria-hidden="true" />
              </a>
            </Button>
          </div>
          <ApplicationSteps />
        </div>
      </section>

      <section className="bg-muted/50 py-20 md:py-28">
        <div className="container mx-auto grid gap-10 px-4 lg:grid-cols-[1fr_1.6fr]">
          <h2 className="text-4xl md:text-5xl font-bold">
            Questions people ask
          </h2>
          <Accordion type="single" collapsible>
            {faqs.map(({ q, a }) => (
              <AccordionItem key={q} value={q}>
                <AccordionTrigger className="py-5 text-left text-lg font-semibold">
                  {q}
                </AccordionTrigger>
                <AccordionContent className="max-w-2xl text-base text-muted-foreground">
                  {a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      <section className="bg-night py-20 text-white md:py-28">
        <div className="container mx-auto px-4">
          <Reveal>
            <h2 className="max-w-3xl text-4xl md:text-6xl font-bold">
              Thinking about solar for your home?
            </h2>
            <p className="mt-5 max-w-xl text-lg text-white/85">
              Call with your last electricity bill in hand. We will tell you
              what size makes sense and what to do next.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button size="lg" asChild>
                <a href="tel:+917501177254">
                  <Phone className="mr-2 h-4 w-4" aria-hidden="true" /> 75011
                  77254
                </a>
              </Button>
              <Button
                size="lg"
                variant="outline"
                asChild
                className={outlineOnNight}
              >
                <a href="tel:+919932706674">
                  <Phone className="mr-2 h-4 w-4" aria-hidden="true" /> 99327
                  06674
                </a>
              </Button>
            </div>
          </Reveal>
          <p className="mt-16 max-w-3xl border-t border-white/20 pt-6 text-sm text-white/75">
            Pritam Electricals is a private contractor. This is not a government
            website. Subsidy rates were checked in December 2026 against the{" "}
            <a
              className="underline underline-offset-4"
              href="https://wb.gov.in/government-schemes-details-pm-surya-ghar-muft-bijli-yojana-scheme.aspx"
              target="_blank"
              rel="noopener noreferrer"
            >
              West Bengal government scheme page
            </a>{" "}
            and can change. The national portal has the final word.
          </p>
        </div>
      </section>
    </div>
  );
}
