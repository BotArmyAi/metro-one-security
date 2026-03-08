import Link from "next/link";
import Image from "next/image";
import {
  ShieldCheckIcon,
  TruckIcon,
  UserGroupIcon,
  MagnifyingGlassIcon,
  BuildingOfficeIcon,
  ClockIcon,
  CheckBadgeIcon,
  PhoneIcon,
} from "@heroicons/react/24/outline";
import AnimatedSection from "@/components/AnimatedSection";
import TestimonialsCarousel from "@/components/TestimonialsCarousel";
import ServiceAreaMap from "@/components/ServiceAreaMap";

const services = [
  {
    icon: ShieldCheckIcon,
    title: "Uniformed Security Guards",
    desc: "Trained, professional officers providing visible deterrence and protection for your property.",
    href: "/services#guards",
  },
  {
    icon: TruckIcon,
    title: "Mobile Patrol",
    desc: "Regular patrol routes with marked vehicles covering large areas and multiple properties.",
    href: "/services#patrol",
  },
  {
    icon: UserGroupIcon,
    title: "Event Security",
    desc: "Crowd management and VIP protection for events of any scale across Metro Detroit.",
    href: "/services#events",
  },
  {
    icon: MagnifyingGlassIcon,
    title: "Private Investigations",
    desc: "Discreet, thorough investigative services for businesses and individuals.",
    href: "/services#investigations",
  },
  {
    icon: BuildingOfficeIcon,
    title: "Executive Protection",
    desc: "Close protection services for executives, dignitaries, and high-profile individuals.",
    href: "/services#executive",
  },
  {
    icon: ClockIcon,
    title: "24/7 Monitoring",
    desc: "Round-the-clock surveillance and rapid response from our operations center.",
    href: "/services#monitoring",
  },
];

const stats = [
  { value: "20+", label: "Years of Experience" },
  { value: "500+", label: "Trained Officers" },
  { value: "1,200+", label: "Clients Protected" },
  { value: "24/7", label: "Operations Center" },
];

const whyUs = [
  {
    icon: CheckBadgeIcon,
    title: "Licensed & Insured",
    desc: "Fully licensed by the State of Michigan with comprehensive liability coverage.",
  },
  {
    icon: ShieldCheckIcon,
    title: "Rigorous Training",
    desc: "All officers complete 120+ hours of training before their first assignment.",
  },
  {
    icon: ClockIcon,
    title: "Rapid Response",
    desc: "Average response time under 15 minutes across our entire service area.",
  },
  {
    icon: PhoneIcon,
    title: "24/7 Support",
    desc: "Our dispatch center never closes. Reach us anytime, day or night.",
  },
];

export default function HomePage() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center bg-navy overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="/images/hero-guard.jpg"
            alt="Professional Metro One Security guard"
            fill
            className="object-cover opacity-30"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/80 to-navy/40" />
        </div>
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-32">
          <AnimatedSection>
            <p className="text-accent font-semibold tracking-wider uppercase text-sm mb-4">
              Metro Detroit&apos;s Trusted Security Partner
            </p>
            <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold text-white leading-tight max-w-4xl">
              Protecting What
              <br />
              <span className="text-accent">Matters Most</span>
            </h1>
            <p className="mt-6 text-lg sm:text-xl text-white/70 max-w-2xl leading-relaxed">
              Professional security services for businesses, communities, and
              individuals across Metro Detroit. Licensed, trained, and committed
              to your safety.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <Link
                href="/contact"
                className="px-8 py-4 bg-accent hover:bg-accent-hover text-white font-semibold rounded-lg transition-all duration-200 hover:shadow-xl hover:shadow-accent/25 text-lg"
              >
                Get a Free Quote
              </Link>
              <Link
                href="/services"
                className="px-8 py-4 bg-white/10 hover:bg-white/20 text-white font-semibold rounded-lg transition-all duration-200 border border-white/20 text-lg"
              >
                Our Services
              </Link>
            </div>
          </AnimatedSection>

          {/* Stats bar */}
          <AnimatedSection delay={0.3}>
            <div className="mt-20 grid grid-cols-2 lg:grid-cols-4 gap-6">
              {stats.map((stat) => (
                <div
                  key={stat.label}
                  className="text-center p-6 rounded-xl bg-white/5 backdrop-blur-sm border border-white/10"
                >
                  <p className="text-3xl sm:text-4xl font-bold text-accent">
                    {stat.value}
                  </p>
                  <p className="mt-2 text-sm text-white/60">{stat.label}</p>
                </div>
              ))}
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-24 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center mb-16">
            <p className="text-accent font-semibold tracking-wider uppercase text-sm mb-3">
              What We Do
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-charcoal">
              Comprehensive Security Solutions
            </h2>
            <p className="mt-4 text-lg text-charcoal/60 max-w-2xl mx-auto">
              From uniformed guards to covert investigations, we deliver
              tailored security programs that protect your assets and people.
            </p>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, i) => (
              <AnimatedSection key={service.title} delay={i * 0.1}>
                <Link
                  href={service.href}
                  className="group block p-8 rounded-2xl border border-gray-100 hover:border-accent/20 hover:shadow-xl hover:shadow-accent/5 transition-all duration-300 h-full"
                >
                  <service.icon className="h-12 w-12 text-accent mb-5 group-hover:scale-110 transition-transform" />
                  <h3 className="text-xl font-bold text-charcoal mb-3">
                    {service.title}
                  </h3>
                  <p className="text-charcoal/60 leading-relaxed">
                    {service.desc}
                  </p>
                </Link>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 bg-navy">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <AnimatedSection>
              <p className="text-accent font-semibold tracking-wider uppercase text-sm mb-3">
                Why Metro One
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">
                The Standard in Professional Security
              </h2>
              <p className="text-white/60 leading-relaxed mb-10">
                For over two decades, Metro One Security has set the benchmark for
                private security in Southeast Michigan. Our commitment to
                excellence, rigorous training, and client-first approach makes us
                the trusted choice for businesses and communities.
              </p>
              <div className="grid sm:grid-cols-2 gap-6">
                {whyUs.map((item) => (
                  <div key={item.title} className="flex gap-4">
                    <item.icon className="h-8 w-8 text-accent shrink-0 mt-1" />
                    <div>
                      <h3 className="text-white font-semibold mb-1">
                        {item.title}
                      </h3>
                      <p className="text-white/50 text-sm leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </AnimatedSection>
            <AnimatedSection delay={0.2}>
              <div className="relative rounded-2xl overflow-hidden aspect-[4/3]">
                <Image
                  src="/images/control-room.jpg"
                  alt="Metro One Security operations center"
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy/60 to-transparent" />
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-navy-light">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center mb-12">
            <p className="text-accent font-semibold tracking-wider uppercase text-sm mb-3">
              Client Testimonials
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-white">
              Trusted by Metro Detroit
            </h2>
          </AnimatedSection>
          <AnimatedSection delay={0.2}>
            <TestimonialsCarousel />
          </AnimatedSection>
        </div>
      </section>

      {/* Service Area */}
      <section className="py-24 bg-navy">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <AnimatedSection>
              <p className="text-accent font-semibold tracking-wider uppercase text-sm mb-3">
                Coverage Area
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">
                Serving All of Metro Detroit
              </h2>
              <p className="text-white/60 leading-relaxed mb-8">
                From downtown Detroit to the suburbs of Oakland County and beyond,
                Metro One Security provides comprehensive coverage across Southeast
                Michigan. Our strategically positioned officers ensure rapid
                response times throughout the region.
              </p>
              <ul className="space-y-3">
                {[
                  "Detroit & Downtown",
                  "Oakland County & Surrounding Areas",
                  "Macomb County",
                  "Wayne County",
                  "Washtenaw County",
                  "Livingston County",
                ].map((area) => (
                  <li key={area} className="flex items-center gap-3 text-white/80">
                    <CheckBadgeIcon className="h-5 w-5 text-accent shrink-0" />
                    {area}
                  </li>
                ))}
              </ul>
            </AnimatedSection>
            <AnimatedSection delay={0.2}>
              <ServiceAreaMap />
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-accent">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <AnimatedSection>
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">
              Ready to Secure Your Property?
            </h2>
            <p className="text-white/80 text-lg mb-10 max-w-2xl mx-auto">
              Contact us today for a free security assessment and customized
              protection plan tailored to your needs.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link
                href="/contact"
                className="px-8 py-4 bg-white text-accent font-semibold rounded-lg hover:bg-white/90 transition-all text-lg"
              >
                Request a Quote
              </Link>
              <a
                href="tel:3135550100"
                className="px-8 py-4 bg-white/20 text-white font-semibold rounded-lg hover:bg-white/30 transition-all border border-white/30 text-lg"
              >
                Call (313) 555-0100
              </a>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </>
  );
}
