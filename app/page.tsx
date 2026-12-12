import { BrandShowcase } from "@/components/brand-showcase";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { GlowCard } from "@/components/motion/glow-card";
import { ProjectRail } from "@/components/motion/project-rail";
import { Reveal } from "@/components/motion/reveal";
import { HomeHero } from "@/components/solar/home-hero";
import {
  ArrowRight,
  Zap,
  Clock,
  Wrench,
  HardHat,
  Bolt,
  CheckCircle2,
} from "lucide-react";
import Link from "next/link";

export default function HomePage() {
  const services = [
    {
      icon: Bolt,
      title: "Electrical Services",
      description:
        "Complete electrical solutions including installation, maintenance, and upgrades for government and private projects.",
    },
    {
      icon: HardHat,
      title: "Civil Construction",
      description:
        "Professional civil construction services for government infrastructure and building projects.",
    },
    {
      icon: Wrench,
      title: "Mechanical Services",
      description:
        "Comprehensive mechanical engineering solutions for industrial and governmental facilities.",
    },
    {
      icon: Clock,
      title: "24/7 Emergency Service",
      description:
        "Round-the-clock emergency services for critical government and private infrastructure.",
    },
  ];

  const govtCredentials = [
    {
      title: "WBSEDCL Approved",
      description:
        "Licensed electrical contractor for West Bengal State Electricity Distribution Company Ltd.",
      code: "Vendor Code: 513671",
    },
    {
      title: "PWD Registered",
      description:
        "Authorized contractor for Public Works Department, Government of West Bengal",
      code: "",
    },
    {
      title: "GST Registered",
      description: "Government registered and compliant business entity",
      code: "GST No: 19AWUPM9315Q1ZA",
    },
  ];

  const projects = [
    {
      title: "3 phase new services connection",
      description:
        "Erection order for effecting 3 phase new services connection by new installation 25 kva DTR IRO PHE 1...Under Patharpratima C.C.C",
      image: "/wbsedcl.png",
      type: "Government",
    },
    {
      title: "PWD Temporary Electrical Installation",
      description:
        "Temporary electrical installation and DG Set. for accommodation of CAPF for various locations of kulpi PS under sundarban police district. Lok Sabha - 2024",
      image: "/pwd.png",
      type: "Government",
    },
    {
      title: "Kulpi Block Development",
      description:
        "Electrification work on hire basis electrical materials including address system etc, at DCRC venue of kulpi Janapriya High School-2024.",
      image: "/biswa-bangla.png",
      type: "Government",
    },
    {
      title: "SUNDARBAN POLICE DISTRICT",
      description:
        "Supply & Installation of Audio Visual on hire basis during the main briefing at kakdwip college ground in c/w Ganga Sagar Mela -2025",
      image: "/police.png",
      type: "Government",
    },
  ];

  return (
    <div className="flex flex-col min-h-screen">
      <HomeHero />

      {/* Government Credentials Section */}
      <section className="py-16 bg-muted/50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Government Credentials</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Officially registered and approved contractor for various
              government departments
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {govtCredentials.map((credential, i) => (
              <Reveal key={credential.title} delay={i * 0.1}>
                <GlowCard className="p-6">
                  <CheckCircle2 className="h-12 w-12 text-primary mb-4" />
                  <h3 className="text-xl font-semibold mb-2">
                    {credential.title}
                  </h3>
                  <p className="text-muted-foreground mb-4">
                    {credential.description}
                  </p>
                  {credential.code && (
                    <Badge className="text-sm font-medium">
                      {credential.code}
                    </Badge>
                  )}
                </GlowCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <BrandShowcase />

      {/* Services Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Our Core Services</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Comprehensive solutions for government and private sector
              projects, ensuring quality and reliability
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service, i) => (
              <Reveal key={service.title} delay={i * 0.08}>
                <GlowCard className="p-6">
                  <service.icon className="h-12 w-12 text-primary mb-4" />
                  <h3 className="text-xl font-semibold mb-2">
                    {service.title}
                  </h3>
                  <p className="text-muted-foreground mb-4">
                    {service.description}
                  </p>
                  <Button
                    variant="link"
                    className="p-0 text-foreground"
                    asChild
                  >
                    <Link href="/services" className="flex items-center">
                      Learn More <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                </GlowCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <ProjectRail projects={projects} />

      {/* CTA Section */}
      <section className="py-16 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-2xl mx-auto">
            <Zap className="h-12 w-12 mx-auto mb-6" />
            <h2 className="text-3xl font-bold mb-4">
              Ready to Start Your Project?
            </h2>
            <p className="mb-8">
              Contact us today for a free consultation and quote. Our team of
              experts is ready to help with your electrical, civil, and
              mechanical needs.
            </p>
            <Button size="lg" variant="secondary" asChild>
              <Link href="/contact">Contact Us Now</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
