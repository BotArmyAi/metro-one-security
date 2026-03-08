import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import {
  ShieldCheckIcon,
  TrophyIcon,
  UsersIcon,
  MapPinIcon,
} from "@heroicons/react/24/outline";
import AnimatedSection from "@/components/AnimatedSection";

export const metadata: Metadata = {
  title: "About Us | Metro One Security - Metro Detroit",
  description:
    "Learn about Metro One Security's mission, leadership team, and 20+ years of protecting Metro Detroit businesses and communities.",
};

const leadership = [
  {
    name: "James Mitchell",
    role: "Founder & CEO",
    bio: "Former Detroit Police Department veteran with 25+ years in law enforcement and private security. James founded Metro One with a vision to bring military-grade discipline to private security.",
  },
  {
    name: "Lisa Chen",
    role: "Chief Operations Officer",
    bio: "15 years of security operations management. Lisa oversees all field operations, ensuring every client receives consistent, high-quality service.",
  },
  {
    name: "Marcus Johnson",
    role: "Director of Training",
    bio: "Former U.S. Army MP and certified security trainer. Marcus developed Metro One's industry-leading 120-hour training curriculum.",
  },
  {
    name: "Angela Torres",
    role: "VP of Client Relations",
    bio: "With a background in corporate consulting, Angela ensures every client relationship is built on trust, communication, and measurable results.",
  },
];

const certifications = [
  "State of Michigan Licensed Security Company",
  "ASIS International Certified",
  "OSHA Safety Certified",
  "National Association of Security Companies Member",
  "BBB A+ Rating",
  "Michigan Association of Security Professionals",
];

const milestones = [
  { year: "2005", event: "Metro One Security founded in Detroit" },
  { year: "2008", event: "Expanded to Oakland & Macomb Counties" },
  { year: "2012", event: "Opened 24/7 operations center" },
  { year: "2015", event: "100th corporate client milestone" },
  { year: "2018", event: "Launched executive protection division" },
  { year: "2020", event: "500+ officers across Metro Detroit" },
  { year: "2023", event: "ASIS International Partnership" },
  { year: "2025", event: "1,200+ active clients protected" },
];

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative py-32 bg-navy overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="/images/corporate-security.jpg"
            alt="Metro One Security team"
            fill
            className="object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/90 to-navy/70" />
        </div>
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <AnimatedSection>
            <p className="text-accent font-semibold tracking-wider uppercase text-sm mb-4">
              About Metro One
            </p>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white">
              Two Decades of
              <br />
              <span className="text-accent">Trusted Protection</span>
            </h1>
            <p className="mt-6 text-lg text-white/60 max-w-2xl mx-auto">
              Founded in 2005, Metro One Security has grown from a small Detroit
              operation into Metro Detroit&apos;s most trusted private security firm.
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* Mission */}
      <section className="py-24 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <AnimatedSection>
              <p className="text-accent font-semibold tracking-wider uppercase text-sm mb-3">
                Our Mission
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold text-charcoal mb-6">
                Protecting Metro Detroit, One Client at a Time
              </h2>
              <p className="text-charcoal/60 leading-relaxed mb-6">
                Our mission is simple: deliver professional, reliable security
                services that give our clients peace of mind. We believe every
                business, community, and individual deserves access to
                high-quality protection.
              </p>
              <p className="text-charcoal/60 leading-relaxed">
                What sets us apart is our commitment to training, our
                investment in our officers, and our refusal to cut corners.
                When you hire Metro One, you&apos;re getting security professionals
                &mdash; not just guards.
              </p>
            </AnimatedSection>
            <AnimatedSection delay={0.2}>
              <div className="grid grid-cols-2 gap-6">
                {[
                  { icon: ShieldCheckIcon, value: "20+", label: "Years in Business" },
                  { icon: UsersIcon, value: "500+", label: "Security Officers" },
                  { icon: TrophyIcon, value: "1,200+", label: "Clients Served" },
                  { icon: MapPinIcon, value: "6", label: "Counties Covered" },
                ].map((stat) => (
                  <div
                    key={stat.label}
                    className="p-6 rounded-2xl bg-light-gray text-center"
                  >
                    <stat.icon className="h-8 w-8 text-accent mx-auto mb-3" />
                    <p className="text-2xl font-bold text-charcoal">
                      {stat.value}
                    </p>
                    <p className="text-sm text-charcoal/50 mt-1">{stat.label}</p>
                  </div>
                ))}
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-24 bg-navy">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center mb-16">
            <p className="text-accent font-semibold tracking-wider uppercase text-sm mb-3">
              Our Journey
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-white">
              Building Trust Since 2005
            </h2>
          </AnimatedSection>
          <div className="relative">
            <div className="absolute left-1/2 -translate-x-px top-0 bottom-0 w-0.5 bg-white/10 hidden md:block" />
            <div className="space-y-8">
              {milestones.map((milestone, i) => (
                <AnimatedSection key={milestone.year} delay={i * 0.1}>
                  <div
                    className={`flex flex-col md:flex-row items-center gap-4 md:gap-8 ${
                      i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                    }`}
                  >
                    <div
                      className={`flex-1 ${
                        i % 2 === 0 ? "md:text-right" : "md:text-left"
                      }`}
                    >
                      <p className="text-accent font-bold text-xl">
                        {milestone.year}
                      </p>
                      <p className="text-white/70 mt-1">{milestone.event}</p>
                    </div>
                    <div className="h-4 w-4 rounded-full bg-accent border-4 border-navy shrink-0 z-10" />
                    <div className="flex-1" />
                  </div>
                </AnimatedSection>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Leadership */}
      <section className="py-24 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center mb-16">
            <p className="text-accent font-semibold tracking-wider uppercase text-sm mb-3">
              Our Team
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-charcoal">
              Leadership You Can Trust
            </h2>
          </AnimatedSection>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {leadership.map((person, i) => (
              <AnimatedSection key={person.name} delay={i * 0.1}>
                <div className="p-6 rounded-2xl border border-gray-100 hover:shadow-lg transition-shadow h-full">
                  <div className="h-20 w-20 rounded-full bg-navy flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl font-bold text-accent">
                      {person.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-charcoal text-center">
                    {person.name}
                  </h3>
                  <p className="text-accent text-sm text-center mb-4">
                    {person.role}
                  </p>
                  <p className="text-charcoal/60 text-sm leading-relaxed">
                    {person.bio}
                  </p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section className="py-24 bg-light-gray">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center mb-12">
            <p className="text-accent font-semibold tracking-wider uppercase text-sm mb-3">
              Credentials
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-charcoal">
              Licensed, Certified, Trusted
            </h2>
          </AnimatedSection>
          <AnimatedSection>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 max-w-4xl mx-auto">
              {certifications.map((cert) => (
                <div
                  key={cert}
                  className="flex items-center gap-3 p-4 rounded-xl bg-white"
                >
                  <ShieldCheckIcon className="h-6 w-6 text-accent shrink-0" />
                  <span className="text-sm font-medium text-charcoal">
                    {cert}
                  </span>
                </div>
              ))}
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-accent">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <AnimatedSection>
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">
              Join the Metro One Family
            </h2>
            <p className="text-white/80 text-lg mb-10">
              Whether you need security services or want to build a career in
              professional security, we&apos;d love to hear from you.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link
                href="/contact"
                className="px-8 py-4 bg-white text-accent font-semibold rounded-lg hover:bg-white/90 transition-all text-lg"
              >
                Get Protected
              </Link>
              <Link
                href="/careers"
                className="px-8 py-4 bg-white/20 text-white font-semibold rounded-lg hover:bg-white/30 transition-all border border-white/30 text-lg"
              >
                View Careers
              </Link>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </>
  );
}
