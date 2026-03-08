import Link from "next/link";
import type { Metadata } from "next";
import {
  BuildingOfficeIcon,
  ShoppingBagIcon,
  HeartIcon,
  AcademicCapIcon,
  TicketIcon,
  HomeModernIcon,
} from "@heroicons/react/24/outline";
import AnimatedSection from "@/components/AnimatedSection";

export const metadata: Metadata = {
  title: "Industries We Serve | Metro One Security",
  description:
    "Metro One Security serves corporate, retail, healthcare, education, events, and residential sectors across Metro Detroit with tailored security solutions.",
};

const industries = [
  {
    icon: BuildingOfficeIcon,
    title: "Corporate & Commercial",
    description:
      "Protect your workplace, employees, and assets with comprehensive corporate security programs. From lobby officers to executive protection, we secure the modern workplace.",
    needs: [
      "Lobby and access control",
      "Employee badge verification",
      "Visitor management systems",
      "After-hours patrol",
      "Parking garage security",
      "Executive protection",
    ],
    stat: "200+",
    statLabel: "Corporate Clients",
  },
  {
    icon: ShoppingBagIcon,
    title: "Retail & Shopping Centers",
    description:
      "Minimize shrinkage and create a safe shopping experience. Our retail security combines visible deterrence with loss prevention expertise to protect your revenue.",
    needs: [
      "Loss prevention officers",
      "Shoplifting deterrence",
      "Parking lot patrol",
      "Customer safety",
      "Emergency response",
      "Employee theft prevention",
    ],
    stat: "40%",
    statLabel: "Avg. Shrinkage Reduction",
  },
  {
    icon: HeartIcon,
    title: "Healthcare & Medical",
    description:
      "Healthcare facilities face unique security challenges. Our officers are specially trained in patient interaction, HIPAA awareness, and de-escalation techniques for medical environments.",
    needs: [
      "Emergency room security",
      "Patient elopement prevention",
      "Visitor screening",
      "Workplace violence prevention",
      "Parking structure patrol",
      "Sensitive area access control",
    ],
    stat: "50+",
    statLabel: "Healthcare Facilities",
  },
  {
    icon: AcademicCapIcon,
    title: "Education & Campus",
    description:
      "From K-12 schools to university campuses, we provide security programs that maintain a safe learning environment while preserving the welcoming atmosphere students need.",
    needs: [
      "Campus patrol",
      "Entry point screening",
      "Event security",
      "After-hours building checks",
      "Emergency lockdown support",
      "Student safety escorts",
    ],
    stat: "30+",
    statLabel: "Educational Institutions",
  },
  {
    icon: TicketIcon,
    title: "Events & Entertainment",
    description:
      "Large gatherings require expert crowd management. Our event security team has protected audiences from 100 to 100,000+ at venues across Southeast Michigan.",
    needs: [
      "Crowd management",
      "VIP protection",
      "Ticket & credential verification",
      "Bag checks & screening",
      "Emergency evacuation",
      "Alcohol compliance",
    ],
    stat: "500+",
    statLabel: "Events Secured Annually",
  },
  {
    icon: HomeModernIcon,
    title: "Residential & HOA",
    description:
      "Give your residents peace of mind with dedicated community security. We work with HOAs, apartment complexes, and gated communities to maintain safe, secure neighborhoods.",
    needs: [
      "Community patrol",
      "Gate & access management",
      "Visitor verification",
      "Noise & nuisance response",
      "Package theft prevention",
      "Emergency coordination",
    ],
    stat: "75+",
    statLabel: "Communities Protected",
  },
];

export default function IndustriesPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative py-32 bg-navy overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-navy via-navy-light to-navy" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <AnimatedSection>
            <p className="text-accent font-semibold tracking-wider uppercase text-sm mb-4">
              Industries We Serve
            </p>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white">
              Security Expertise
              <br />
              <span className="text-accent">Across Every Sector</span>
            </h1>
            <p className="mt-6 text-lg text-white/60 max-w-2xl mx-auto">
              Every industry has unique security challenges. We bring specialized
              knowledge and tailored solutions to each sector we serve.
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* Industries Grid */}
      <section className="py-24 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {industries.map((industry, i) => (
              <AnimatedSection key={industry.title} delay={i * 0.1}>
                <div className="h-full p-8 rounded-2xl border border-gray-100 hover:border-accent/20 hover:shadow-xl hover:shadow-accent/5 transition-all duration-300 group">
                  <div className="flex items-center justify-between mb-6">
                    <industry.icon className="h-12 w-12 text-accent group-hover:scale-110 transition-transform" />
                    <div className="text-right">
                      <p className="text-2xl font-bold text-accent">
                        {industry.stat}
                      </p>
                      <p className="text-xs text-charcoal/40">
                        {industry.statLabel}
                      </p>
                    </div>
                  </div>
                  <h3 className="text-xl font-bold text-charcoal mb-3">
                    {industry.title}
                  </h3>
                  <p className="text-charcoal/60 text-sm leading-relaxed mb-6">
                    {industry.description}
                  </p>
                  <div className="space-y-2">
                    {industry.needs.map((need) => (
                      <div
                        key={need}
                        className="flex items-center gap-2 text-sm text-charcoal/70"
                      >
                        <div className="h-1.5 w-1.5 rounded-full bg-accent shrink-0" />
                        {need}
                      </div>
                    ))}
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-navy">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <AnimatedSection>
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">
              Don&apos;t See Your Industry?
            </h2>
            <p className="text-white/60 text-lg mb-10">
              We serve many more sectors than listed here. Contact us to discuss
              your specific security needs and we&apos;ll create a tailored solution.
            </p>
            <Link
              href="/contact"
              className="inline-flex px-8 py-4 bg-accent hover:bg-accent-hover text-white font-semibold rounded-lg transition-all text-lg"
            >
              Contact Us Today
            </Link>
          </AnimatedSection>
        </div>
      </section>
    </>
  );
}
