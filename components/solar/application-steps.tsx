"use client";

import { Reveal } from "@/components/motion/reveal";
import { motion, useScroll, useSpring } from "framer-motion";
import { useRef } from "react";

const steps = [
  {
    title: "Register on the national portal",
    text: "Go to pmsuryaghar.gov.in and sign up with your mobile number and the consumer number printed on your electricity bill.",
  },
  {
    title: "Apply for rooftop solar",
    text: "Fill in the application and upload your documents. Your electricity company checks that the connection can take the system.",
  },
  {
    title: "Choose a registered vendor",
    text: "The subsidy is paid only when a vendor registered for the scheme does the installation. Ask any vendor, including us, to show their current registration.",
  },
  {
    title: "Install the system",
    text: "Panels, inverter, earthing and wiring go in. The solar panels must be Indian-made to qualify for the subsidy.",
  },
  {
    title: "Inspection and net meter",
    text: "The electricity company inspects the work and fits a net meter that counts units in both directions.",
  },
  {
    title: "Subsidy reaches your bank",
    text: "Once commissioning is confirmed, add your bank details on the portal. The money comes straight to your account.",
  },
];

/** The wire down the side energises as you scroll through the steps. */
export function ApplicationSteps() {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 65%", "end 65%"],
  });
  const scaleY = useSpring(scrollYProgress, { stiffness: 140, damping: 28 });

  return (
    <div className="relative pl-16 md:pl-20">
      <span
        aria-hidden="true"
        className="absolute bottom-0 left-[21px] top-0 w-1.5 rounded-full bg-border"
      />
      <motion.span
        aria-hidden="true"
        className="absolute bottom-0 left-[21px] top-0 w-1.5 origin-top rounded-full bg-primary"
        style={{ scaleY }}
      />
      <ol ref={ref} className="space-y-12">
        {steps.map((step, i) => (
          <li key={step.title} className="relative">
            <span
              aria-hidden="true"
              className="absolute -left-16 grid h-12 w-12 place-items-center rounded-full border-4 border-background bg-primary font-display text-xl font-bold text-primary-foreground md:-left-20"
            >
              {i + 1}
            </span>
            <Reveal>
              <h3 className="pt-1.5 text-2xl font-bold">{step.title}</h3>
              <p className="mt-2 max-w-xl text-muted-foreground">{step.text}</p>
            </Reveal>
          </li>
        ))}
      </ol>
    </div>
  );
}
