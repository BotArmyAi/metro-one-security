"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import {
  BriefcaseIcon,
  AcademicCapIcon,
  HeartIcon,
  CurrencyDollarIcon,
  ClockIcon,
  ArrowTrendingUpIcon,
} from "@heroicons/react/24/outline";
import AnimatedSection from "@/components/AnimatedSection";

const benefits = [
  {
    icon: CurrencyDollarIcon,
    title: "Competitive Pay",
    desc: "Above-industry-average wages with regular performance-based raises.",
  },
  {
    icon: HeartIcon,
    title: "Health Benefits",
    desc: "Medical, dental, and vision insurance for full-time officers.",
  },
  {
    icon: AcademicCapIcon,
    title: "Paid Training",
    desc: "120+ hours of paid professional training before your first assignment.",
  },
  {
    icon: ArrowTrendingUpIcon,
    title: "Career Growth",
    desc: "Clear advancement paths from officer to supervisor to management.",
  },
  {
    icon: ClockIcon,
    title: "Flexible Schedules",
    desc: "Full-time, part-time, and weekend options to fit your life.",
  },
  {
    icon: BriefcaseIcon,
    title: "Uniform & Equipment",
    desc: "Professional uniforms and all necessary equipment provided at no cost.",
  },
];

const openings = [
  {
    title: "Uniformed Security Officer",
    type: "Full-Time / Part-Time",
    location: "Various - Metro Detroit",
  },
  {
    title: "Mobile Patrol Officer",
    type: "Full-Time",
    location: "Oakland County",
  },
  {
    title: "Event Security Specialist",
    type: "Part-Time / On-Call",
    location: "Metro Detroit",
  },
  {
    title: "Security Supervisor",
    type: "Full-Time",
    location: "Detroit",
  },
  {
    title: "Loss Prevention Officer",
    type: "Full-Time",
    location: "Wayne County",
  },
];

export default function CareersPage() {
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
              Join Our Team
            </p>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white">
              Build a Career in
              <br />
              <span className="text-accent">Professional Security</span>
            </h1>
            <p className="mt-6 text-lg text-white/60 max-w-2xl mx-auto">
              Join 500+ security professionals protecting Metro Detroit. We invest
              in our people with industry-leading training, benefits, and growth
              opportunities.
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-24 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center mb-16">
            <p className="text-accent font-semibold tracking-wider uppercase text-sm mb-3">
              Why Work With Us
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-charcoal">
              More Than Just a Job
            </h2>
          </AnimatedSection>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {benefits.map((benefit, i) => (
              <AnimatedSection key={benefit.title} delay={i * 0.1}>
                <div className="p-8 rounded-2xl border border-gray-100 hover:shadow-lg transition-shadow h-full">
                  <benefit.icon className="h-10 w-10 text-accent mb-4" />
                  <h3 className="text-lg font-bold text-charcoal mb-2">
                    {benefit.title}
                  </h3>
                  <p className="text-charcoal/60 text-sm leading-relaxed">
                    {benefit.desc}
                  </p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Open Positions */}
      <section className="py-24 bg-light-gray">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center mb-12">
            <p className="text-accent font-semibold tracking-wider uppercase text-sm mb-3">
              Open Positions
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-charcoal">
              Current Opportunities
            </h2>
          </AnimatedSection>
          <div className="max-w-3xl mx-auto space-y-4">
            {openings.map((job, i) => (
              <AnimatedSection key={job.title} delay={i * 0.1}>
                <div className="p-6 rounded-xl bg-white border border-gray-100 hover:border-accent/20 hover:shadow-md transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <h3 className="font-bold text-charcoal">{job.title}</h3>
                    <p className="text-sm text-charcoal/50 mt-1">
                      {job.type} &middot; {job.location}
                    </p>
                  </div>
                  <a
                    href="#apply"
                    className="px-5 py-2 bg-accent hover:bg-accent-hover text-white text-sm font-semibold rounded-lg transition-all text-center shrink-0"
                  >
                    Apply Now
                  </a>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Application Form */}
      <section id="apply" className="py-24 bg-navy">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center mb-12">
            <p className="text-accent font-semibold tracking-wider uppercase text-sm mb-3">
              Apply Now
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-white">
              Start Your Application
            </h2>
            <p className="mt-4 text-white/60">
              Fill out the form below and our recruiting team will be in touch
              within 48 hours.
            </p>
          </AnimatedSection>

          {submitted ? (
            <AnimatedSection>
              <div className="text-center p-12 rounded-2xl bg-white/5 border border-white/10">
                <div className="h-16 w-16 rounded-full bg-green-500/20 flex items-center justify-center mx-auto mb-4">
                  <svg
                    className="h-8 w-8 text-green-400"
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
                <h3 className="text-xl font-bold text-white mb-2">
                  Application Received!
                </h3>
                <p className="text-white/60">
                  Thank you for your interest in Metro One Security. Our team will
                  review your application and contact you within 48 hours.
                </p>
              </div>
            </AnimatedSection>
          ) : (
            <AnimatedSection>
              <form
                onSubmit={handleSubmit}
                className="space-y-6 p-8 rounded-2xl bg-white/5 border border-white/10"
              >
                <div className="grid sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-white/80 mb-2">
                      First Name *
                    </label>
                    <input
                      type="text"
                      required
                      className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/10 text-white placeholder-white/30 focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-colors"
                      placeholder="John"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-white/80 mb-2">
                      Last Name *
                    </label>
                    <input
                      type="text"
                      required
                      className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/10 text-white placeholder-white/30 focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-colors"
                      placeholder="Doe"
                    />
                  </div>
                </div>
                <div className="grid sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-white/80 mb-2">
                      Email *
                    </label>
                    <input
                      type="email"
                      required
                      className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/10 text-white placeholder-white/30 focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-colors"
                      placeholder="john@example.com"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-white/80 mb-2">
                      Phone *
                    </label>
                    <input
                      type="tel"
                      required
                      className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/10 text-white placeholder-white/30 focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-colors"
                      placeholder="(313) 555-0000"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-white/80 mb-2">
                    Position of Interest *
                  </label>
                  <select
                    required
                    className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/10 text-white focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-colors"
                  >
                    <option value="" className="bg-navy">
                      Select a position...
                    </option>
                    {openings.map((job) => (
                      <option key={job.title} value={job.title} className="bg-navy">
                        {job.title}
                      </option>
                    ))}
                    <option value="other" className="bg-navy">
                      Other
                    </option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-white/80 mb-2">
                    Relevant Experience
                  </label>
                  <textarea
                    rows={4}
                    className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/10 text-white placeholder-white/30 focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-colors resize-none"
                    placeholder="Tell us about your security, law enforcement, or military experience..."
                  />
                </div>
                <button
                  type="submit"
                  className="w-full py-4 bg-accent hover:bg-accent-hover text-white font-semibold rounded-lg transition-all text-lg"
                >
                  Submit Application
                </button>
              </form>
            </AnimatedSection>
          )}
        </div>
      </section>
    </>
  );
}
