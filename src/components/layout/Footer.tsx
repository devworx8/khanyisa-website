import Link from "next/link";
import Logo from "@/components/shared/Logo";
import { ORG, ADDRESSES, CONTACTS, NAV_LINKS } from "@/lib/constants";
import { Phone, Mail, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-neutral-900 text-white" role="contentinfo">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Logo colorMode="mono-light" size="md" className="mb-4" />
            <p className="font-accent italic text-white/70 text-sm mb-4">
              &ldquo;{ORG.tagline}&rdquo;
            </p>
            <p className="text-white/60 text-sm">
              Registered NPO No. {ORG.npoNumber}
            </p>
            <p className="text-white/60 text-sm">
              SARS PBO number available on request
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-white/70 hover:text-secondary transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/donate"
                  className="text-secondary font-semibold hover:text-secondary-light transition-colors"
                >
                  Donate Now
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-bold mb-4">Contact Us</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-2">
                <Phone className="w-4 h-4 mt-1 text-secondary flex-shrink-0" aria-hidden="true" />
                <div>
                  <a
                    href={`tel:${CONTACTS[0].phone.replace(/\s/g, "")}`}
                    className="text-white/70 hover:text-white transition-colors"
                  >
                    {CONTACTS[0].phone}
                  </a>
                  <p className="text-white/50 text-xs">{CONTACTS[0].name}</p>
                </div>
              </li>
              <li className="flex items-start gap-2">
                <Mail className="w-4 h-4 mt-1 text-secondary flex-shrink-0" aria-hidden="true" />
                <a
                  href={`mailto:${CONTACTS[0].email}`}
                  className="text-white/70 hover:text-white transition-colors text-sm break-all"
                >
                  {CONTACTS[0].email}
                </a>
              </li>
              <li>
                <a
                  href="https://wa.me/27733433411"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 mt-2 px-4 py-2 bg-green-600 text-white rounded-lg text-sm font-medium hover:bg-green-700 transition-colors min-h-[44px]"
                >
                  WhatsApp Us
                </a>
              </li>
            </ul>
          </div>

          {/* Addresses */}
          <div>
            <h3 className="text-lg font-bold mb-4">Find Us</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 mt-1 text-secondary flex-shrink-0" aria-hidden="true" />
                <div>
                  <p className="text-white/50 text-xs font-semibold uppercase tracking-wider mb-1">
                    Clubhouse
                  </p>
                  <p className="text-white/70 text-sm">{ADDRESSES.clubhouse}</p>
                </div>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 mt-1 text-secondary flex-shrink-0" aria-hidden="true" />
                <div>
                  <p className="text-white/50 text-xs font-semibold uppercase tracking-wider mb-1">
                    Registered Address
                  </p>
                  <p className="text-white/70 text-sm">
                    {ADDRESSES.registered}
                  </p>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-white/50 text-sm">
            &copy; {new Date().getFullYear()} {ORG.name}. All rights reserved.
          </p>
          <p className="text-white/50 text-sm font-accent italic">
            &ldquo;{ORG.motto}&rdquo;
          </p>
        </div>
      </div>
    </footer>
  );
}
