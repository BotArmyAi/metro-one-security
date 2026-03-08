"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import {
  PhoneIcon,
  EnvelopeIcon,
  MapPinIcon,
  ClockIcon,
} from "@heroicons/react/24/outline";
import AnimatedSection from "@/components/AnimatedSection";
import ServiceAreaMap from "@/components/ServiceAreaMap";

const contactInfo = [
  {
    icon: PhoneIcon,
    title: "Phone",
    lines: ["(313) 555-0100", "24/7 Emergency Dispatch"],
  },
  {
    icon: EnvelopeIcon,
    title: "Email",
    lines: ["info@metro1security.com", "quotes@metro1security.com"],
  },
  {
    icon: MapPinIcon,
    title: "Main Office",
    lines: ["1500 Woodward Ave, Suite 300", "Detroit, MI 48226"],
  },
  {
    icon: ClockIcon,
    title: "Office Hours",
    lines: ["Mon-Fri: 8:00 AM - 6:00 PM", "24/7 Dispatch Available"],
  },
];

const serviceTypes = [
  "Uniformed Security Guards",
  "Mobile Patrol",
  "Event Security",
  "Executive Protection",
  "Private Investigations",
  "Retail Loss Prevention",
  "Residential Security",
  "Other / Custom",
];

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <>
      {/* Hero */}
      <section className="relative py-32 bg-navy overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-navy via-navy-light to-navy" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <AnimatedSection>
            <p className="text-accent font-semibold tracking-wider uppercase text-sm mb-4">
              Get in Touch
            </p>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white">
              Let&apos;s Discuss Your
              <br />
              <span className="text-accent">Security Needs</span>
            </h1>
            <p className="mt-6 text-lg text-white/60 max-w-2xl mx-auto">
              Request a free security assessment and quote. Our team responds
              within 2 business hours.
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="py-16 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {contactInfo.map((info, i) => (
              <AnimatedSection key={info.title} delay={i * 0.1}>
                <div className="p-6 rounded-2xl bg-light-gray text-center h-full">
                  <info.icon className="h-8 w-8 text-accent mx-auto mb-3" />
                  <h3 className="font-bold text-charcoal mb-2">{info.title}</h3>
                  {info.lines.map((line) => (
                    <p key={line} className="text-sm text-charcoal/60">
                      {line}
                    </p>
                  ))}
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form */}
      <section className="py-24 bg-light-gray">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16">
            <AnimatedSection>
              <p className="text-accent font-semibold tracking-wider uppercase text-sm mb-3">
                Request a Quote
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold text-charcoal mb-6">
                Tell Us What You Need
              </h2>

              {submitted ? (
                <div className="p-12 rounded-2xl bg-white text-center">
                  <div className="h-16 w-16 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-4">
                    <svg
                      className="h-8 w-8 text-green-600"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                  </div>
                  <h3 className="text-xl font-bold text-charcoal mb-2">
                    Message Sent!
                  </h3>
                  <p className="text-charcoal/60">
                    Thank you for reaching out. A member of our team will respond
                    within 2 business hours.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-charcoal mb-2">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        className="w-full px-4 py-3 rounded-lg border border-gray-200 bg-white text-charcoal focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-colors"
                        placeholder="Your name"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-charcoal mb-2">
                        Company / Organization
                      </label>
                      <input
                        type="text"
                        className="w-full px-4 py-3 rounded-lg border border-gray-200 bg-white text-charcoal focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-colors"
                        placeholder="Company name"
                      />
                    </div>
                  </div>
                  <div className="grid sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-charcoal mb-2">
                        Email *
                      </label>
                      <input
                        type="email"
                        required
                        className="w-full px-4 py-3 rounded-lg border border-gray-200 bg-white text-charcoal focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-colors"
                        placeholder="you@example.com"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-charcoal mb-2">
                        Phone *
                      </label>
                      <input
                        type="tel"
                        required
                        className="w-full px-4 py-3 rounded-lg border border-gray-200 bg-white text-charcoal focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-colors"
                        placeholder="(313) 555-0000"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-charcoal mb-2">
                      Service Type *
                    </label>
                    <select
                      required
                      className="w-full px-4 py-3 rounded-lg border border-gray-200 bg-white text-charcoal focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-colors"
                    >
                      <option value="">Select a service...</option>
                      {serviceTypes.map((type) => (
                        <option key={type} value={type}>
                          {type}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-charcoal mb-2">
                      Message *
                    </label>
                    <textarea
                      rows={5}
                      required
                      className="w-full px-4 py-3 rounded-lg border border-gray-200 bg-white text-charcoal focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-colors resize-none"
                      placeholder="Describe your security needs, property details, and any specific requirements..."
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full py-4 bg-accent hover:bg-accent-hover text-white font-semibold rounded-lg transition-all text-lg"
                  >
                    Send Message
                  </button>
                </form>
              )}
            </AnimatedSection>

            {/* Map */}
            <AnimatedSection delay={0.2}>
              <p className="text-accent font-semibold tracking-wider uppercase text-sm mb-3">
                Service Coverage
              </p>
              <h2 className="text-3xl font-bold text-charcoal mb-8">
                Our Coverage Area
              </h2>
              <ServiceAreaMap />
              <div className="mt-8 p-6 rounded-2xl bg-white">
                <h3 className="font-bold text-charcoal mb-3">
                  Metro One Security Headquarters
                </h3>
                <p className="text-charcoal/60 text-sm">
                  1500 Woodward Ave, Suite 300
                  <br />
                  Detroit, MI 48226
                </p>
                <div className="mt-4 pt-4 border-t border-gray-100">
                  <p className="text-sm text-charcoal/60">
                    <span className="font-semibold text-charcoal">
                      24/7 Dispatch:
                    </span>{" "}
                    (313) 555-0100
                  </p>
                  <p className="text-sm text-charcoal/60 mt-1">
                    <span className="font-semibold text-charcoal">Email:</span>{" "}
                    info@metro1security.com
                  </p>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>
    </>
  );
}
