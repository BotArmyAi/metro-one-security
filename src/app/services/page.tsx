import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import {
  ShieldCheckIcon,
  TruckIcon,
  UserGroupIcon,
  MagnifyingGlassIcon,
  BuildingOfficeIcon,
  ShoppingBagIcon,
  HomeModernIcon,
} from "@heroicons/react/24/outline";
import AnimatedSection from "@/components/AnimatedSection";

export const metadata: Metadata = {
  title: "Security Services | Metro One Security - Metro Detroit",
  description:
    "Professional security services including uniformed guards, mobile patrol, event security, executive protection, private investigations, and more across Metro Detroit.",
};

const services = [
  {
    id: "guards",
    icon: ShieldCheckIcon,
    title: "Uniformed Security Guards",
    image: "/images/hero-guard.jpg",
    description:
      "Our uniformed security officers are the backbone of property protection. Each guard undergoes extensive background checks, 120+ hours of training, and ongoing professional development to ensure the highest standards of service.",
    features: [
      "Armed and unarmed options",
      "24/7 availability",
      "Custom uniform with your branding",
      "Detailed incident reporting",
      "Access control management",
      "Emergency response trained",
    ],
  },
  {
    id: "patrol",
    icon: TruckIcon,
    title: "Mobile Patrol Services",
    image: "/images/mobile-patrol.jpg",
    description:
      "Cost-effective security coverage for large areas, multiple properties, or after-hours protection. Our marked patrol vehicles conduct regular routes with randomized schedules to maximize deterrence.",
    features: [
      "Marked security vehicles",
      "GPS-tracked patrol routes",
      "Randomized patrol schedules",
      "Lock/unlock services",
      "Property condition checks",
      "Alarm response",
    ],
  },
  {
    id: "events",
    icon: UserGroupIcon,
    title: "Event Security",
    image: "/images/event-security.jpg",
    description:
      "From corporate galas to large-scale festivals, our event security team manages crowds, protects VIPs, and ensures your event runs smoothly and safely. Experienced with events of all sizes across Metro Detroit.",
    features: [
      "Crowd management",
      "VIP protection",
      "Access point control",
      "Bag check & screening",
      "Emergency evacuation planning",
      "Plainclothes officers available",
    ],
  },
  {
    id: "executive",
    icon: BuildingOfficeIcon,
    title: "Executive Protection",
    image: "/images/executive-protection.jpg",
    description:
      "Discreet, professional close protection for executives, dignitaries, celebrities, and high-net-worth individuals. Our executive protection agents are former law enforcement and military professionals.",
    features: [
      "Advance route planning",
      "Threat assessment",
      "Secure transportation",
      "Travel security",
      "Residential protection",
      "Low-profile or visible options",
    ],
  },
  {
    id: "investigations",
    icon: MagnifyingGlassIcon,
    title: "Private Investigations",
    image: "/images/corporate-security.jpg",
    description:
      "Licensed private investigators conducting discreet, thorough investigations for businesses and individuals. From internal theft to background checks, we uncover the truth with professionalism.",
    features: [
      "Workplace investigations",
      "Background checks",
      "Surveillance operations",
      "Insurance fraud investigation",
      "Asset searches",
      "Court-admissible documentation",
    ],
  },
  {
    id: "retail",
    icon: ShoppingBagIcon,
    title: "Retail Loss Prevention",
    image: "/images/retail-security.jpg",
    description:
      "Protect your bottom line with our specialized retail security programs. We combine visible deterrence with covert operations to minimize shrinkage and create a safe shopping environment.",
    features: [
      "Uniformed & plainclothes officers",
      "Shoplifting prevention",
      "Employee theft investigation",
      "CCTV monitoring",
      "Customer service oriented",
      "Detailed loss reports",
    ],
  },
  {
    id: "residential",
    icon: HomeModernIcon,
    title: "Residential Security",
    image: "/images/residential-security.jpg",
    description:
      "Keep your community safe with dedicated residential security patrols and gate officers. We work with HOAs, apartment complexes, and gated communities to create secure living environments.",
    features: [
      "Community patrol",
      "Gate/access control",
      "Visitor management",
      "Parking enforcement",
      "Noise complaint response",
      "Package security",
    ],
  },
];

export default function ServicesPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative py-32 bg-navy overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-navy via-navy-light to-navy" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <AnimatedSection>
            <p className="text-accent font-semibold tracking-wider uppercase text-sm mb-4">
              Our Services
            </p>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white">
              Security Solutions That
              <br />
              <span className="text-accent">Deliver Results</span>
            </h1>
            <p className="mt-6 text-lg text-white/60 max-w-2xl mx-auto">
              Comprehensive security programs tailored to your unique needs.
              Every service backed by trained professionals and proven protocols.
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* Services */}
      {services.map((service, i) => (
        <section
          key={service.id}
          id={service.id}
          className={`py-24 ${i % 2 === 0 ? "bg-white" : "bg-light-gray"}`}
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div
              className={`grid lg:grid-cols-2 gap-16 items-center ${
                i % 2 !== 0 ? "lg:flex-row-reverse" : ""
              }`}
            >
              <AnimatedSection
                className={i % 2 !== 0 ? "lg:order-2" : ""}
              >
                <div className="relative rounded-2xl overflow-hidden aspect-[16/10] shadow-2xl">
                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    className="object-cover"
                  />
                </div>
              </AnimatedSection>
              <AnimatedSection
                delay={0.2}
                className={i % 2 !== 0 ? "lg:order-1" : ""}
              >
                <service.icon className="h-12 w-12 text-accent mb-5" />
                <h2 className="text-3xl font-bold text-charcoal mb-4">
                  {service.title}
                </h2>
                <p className="text-charcoal/60 leading-relaxed mb-8">
                  {service.description}
                </p>
                <div className="grid sm:grid-cols-2 gap-3 mb-8">
                  {service.features.map((feature) => (
                    <div
                      key={feature}
                      className="flex items-center gap-2 text-charcoal/70"
                    >
                      <ShieldCheckIcon className="h-4 w-4 text-accent shrink-0" />
                      <span className="text-sm">{feature}</span>
                    </div>
                  ))}
                </div>
                <Link
                  href="/contact"
                  className="inline-flex px-6 py-3 bg-accent hover:bg-accent-hover text-white font-semibold rounded-lg transition-all"
                >
                  Request This Service
                </Link>
              </AnimatedSection>
            </div>
          </div>
        </section>
      ))}

      {/* CTA */}
      <section className="py-24 bg-navy">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <AnimatedSection>
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">
              Need a Custom Security Solution?
            </h2>
            <p className="text-white/60 text-lg mb-10">
              Every property and business has unique security needs. Let our team
              design a comprehensive program tailored specifically for you.
            </p>
            <Link
              href="/contact"
              className="inline-flex px-8 py-4 bg-accent hover:bg-accent-hover text-white font-semibold rounded-lg transition-all text-lg"
            >
              Schedule a Free Consultation
            </Link>
          </AnimatedSection>
        </div>
      </section>
    </>
  );
}
