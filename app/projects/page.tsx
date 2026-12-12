import { GlowCard } from "@/components/motion/glow-card";
import { PageHero } from "@/components/motion/page-hero";
import { Reveal } from "@/components/motion/reveal";
import { Badge } from "@/components/ui/badge";
import Image from "next/image";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Our Projects",
  description:
    "Explore our portfolio of successful government electrical projects, including power distribution, lighting solutions, and emergency installations.",
  keywords: [
    "electrical projects",
    "government electrical work",
    "power distribution projects",
    "lighting installation projects",
    "emergency electrical projects",
    "industrial electrical projects",
  ],
  openGraph: {
    title: "Pritam Electrical Projects - Government & Industrial Solutions",
    description:
      "Explore our portfolio of successful government electrical projects, including power distribution, lighting solutions, and emergency installations.",
  },
};

export default function ProjectsPage() {
  const projects = [
    {
      title: "3 Phase new services connection",
      category: "Government",
      description:
        "Erection order for effecting 3 phase new services connection by new installation 25 kva DTR IRO PHE 1...Under Patharpratima C.C.C",
      image: "/wbsedcl.png",
      services: ["Transformer Installation", "New Connection"],
    },
    {
      title: "Installation of 56 Nos. Single phase energy meter.",
      category: "Government",
      description:
        "Single service Line with 2 core 4sq.mm/6sq.mm PVC cable and supply all materials for effecting new service under kulpi c.c.c",
      image: "/wbsedcl.png",
      services: ["Transformer Installation", "New Connection"],
    },
    {
      title: "PWD Temporary / AI Work Electrical Installation",
      category: "Government",
      description:
        "Temporary electrical installation and DG Set. for accommodation of CAPF for various locations of kulpi PS under sundarban police district. Lok Sabha - 2024",
      image: "/pwd.png",
      services: ["Electrical Installation", "Energy Management"],
    },
    {
      title: "Kulpi Block Development / AI Work",
      category: "Government",
      description:
        "Electrification work on hire basis electrical materials including address system etc, at DCRC venue of kulpi Janapriya High School-2024.",
      image: "/biswa-bangla.png",
      services: ["Audio System", "Lighting System", "CCTV Installation"],
    },
    {
      title: "SUNDARBAN POLICE DISTRICT / AI Work",
      category: "Government",
      description:
        "Supply & Installation of Audio Visual on hire basis during the main briefing at kakdwip college ground in c/w Ganga Sagar Mela -2025",
      image: "/police.png",
      services: [
        "Sound System",
        "Visual System",
        "LED WALL",
        "Live Broadcasting",
      ],
    },
    {
      title: "PWD- Temporary / AI Work Arrangement for Illumination",
      category: "Government",
      description:
        "Arrangement for Illumination, PA System and DG Set for Bus Bufferzone at SH-1, at 2no. locations, from polerhat to mirzapur. Gangasagar Mela -2024",
      image: "/pwd.png",
      services: ["Industrial Wiring", "Power Distribution", "Safety Systems"],
    },
  ];

  return (
    <div className="min-h-screen">
      <PageHero
        title="Our Projects"
        description="Showcasing our expertise through successful electrical installations and solutions"
        image="https://images.unsplash.com/photo-1497366216548-37526070297c?w=1920&h=400&fit=crop"
      />

      {/* Projects Grid */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {projects.map((project, i) => (
              <Reveal key={project.title} delay={(i % 2) * 0.1}>
                <GlowCard>
                  <div className="relative h-48">
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      className="object-contain"
                    />
                  </div>
                  <div className="p-6">
                    <Badge className="mb-2">{project.category}</Badge>
                    <h3 className="text-xl font-semibold mb-2">
                      {project.title}
                    </h3>
                    <p className="text-muted-foreground mb-4">
                      {project.description}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {project.services.map((service) => (
                        <Badge key={service} variant="secondary">
                          {service}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </GlowCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
