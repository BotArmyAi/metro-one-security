import Link from "next/link";
import { ShieldCheckIcon } from "@heroicons/react/24/outline";

const footerLinks = {
  services: [
    { label: "Uniformed Guards", href: "/services#guards" },
    { label: "Mobile Patrol", href: "/services#patrol" },
    { label: "Event Security", href: "/services#events" },
    { label: "Executive Protection", href: "/services#executive" },
    { label: "Investigations", href: "/services#investigations" },
  ],
  company: [
    { label: "About Us", href: "/about" },
    { label: "Industries", href: "/industries" },
    { label: "Careers", href: "/careers" },
    { label: "Contact", href: "/contact" },
  ],
  areas: [
    "Detroit",
    "Oakland County",
    "Macomb County",
    "Wayne County",
    "Washtenaw County",
  ],
};

export default function Footer() {
  return (
    <footer className="bg-navy text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div>
            <Link href="/" className="flex items-center gap-3 mb-6">
              <ShieldCheckIcon className="h-8 w-8 text-accent" />
              <div>
                <span className="text-lg font-bold tracking-tight">METRO ONE</span>
                <span className="block text-[9px] font-semibold tracking-[0.3em] text-accent uppercase">
                  Security
                </span>
              </div>
            </Link>
            <p className="text-white/60 text-sm leading-relaxed">
              Professional security solutions protecting businesses and
              communities across Metro Detroit since 2005.
            </p>
            <div className="mt-6 space-y-2 text-sm text-white/60">
              <p>Licensed &amp; Insured</p>
              <p>24/7 Dispatch Center</p>
              <p className="text-accent font-semibold text-base">
                (313) 555-0100
              </p>
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white/40 mb-4">
              Services
            </h3>
            <ul className="space-y-3">
              {footerLinks.services.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/60 hover:text-accent transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white/40 mb-4">
              Company
            </h3>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/60 hover:text-accent transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Service Areas */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white/40 mb-4">
              Service Areas
            </h3>
            <ul className="space-y-3">
              {footerLinks.areas.map((area) => (
                <li key={area} className="text-sm text-white/60">
                  {area}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-white/10 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-sm text-white/40">
            &copy; {new Date().getFullYear()} Metro One Security. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm text-white/40">
            <Link href="/privacy" className="hover:text-white/60 transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-white/60 transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
