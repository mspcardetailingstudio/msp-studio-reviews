import Image from "next/image";
import { Instagram, MapPin, Phone, Mail, Clock } from "lucide-react";
import { studio } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="relative border-t border-bone/10 bg-charcoal pt-16">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <div className="grid grid-cols-1 gap-12 pb-12 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <Image
              src="/logo.webp"
              alt="MSP Car Detailing Studio logo"
              width={160}
              height={56}
              className="h-12 w-auto object-contain"
            />
            <p className="mt-4 font-display text-sm italic text-gold/80">
              &ldquo;{studio.tagline}&rdquo;
            </p>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-steel">
              Premium car detailing, ceramic coating and paint protection —
              transforming cars into showpieces, one panel at a time.
            </p>
            <div className="mt-6 flex gap-3">
              <a
                href={studio.socials.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-bone/15 text-bone/70 transition-colors hover:border-gold hover:text-gold"
              >
                <Instagram size={18} />
              </a>
            </div>
          </div>

          <div>
            <h3 className="font-display text-sm uppercase tracking-widest2 text-gold">Contact</h3>
            <ul className="mt-5 space-y-4 text-sm text-steel">
              {studio.contacts.map((contact) => (
                <li key={contact.name} className="flex items-start gap-3">
                  <Phone size={16} className="mt-0.5 text-gold" />
                  <span>
                    {contact.name}
                    <br />
                    <a href={`tel:${contact.tel}`} className="text-bone/70 hover:text-bone">
                      {contact.phone}
                    </a>
                  </span>
                </li>
              ))}
              <li className="flex items-start gap-3">
                <Mail size={16} className="mt-0.5 text-gold" />
                <a href={`mailto:${studio.email}`} className="hover:text-bone">
                  {studio.email}
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-display text-sm uppercase tracking-widest2 text-gold">Location</h3>
            <ul className="mt-5 space-y-4 text-sm text-steel">
              <li className="flex items-start gap-3">
                <MapPin size={16} className="mt-0.5 shrink-0 text-gold" />
                <a href={studio.mapsUrl} target="_blank" rel="noopener noreferrer" className="hover:text-bone">
                  {studio.address}
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-display text-sm uppercase tracking-widest2 text-gold">Business Hours</h3>
            <ul className="mt-5 space-y-3 text-sm text-steel">
              {studio.hours.map((h) => (
                <li key={h.day} className="flex items-start gap-3">
                  <Clock size={16} className="mt-0.5 shrink-0 text-gold" />
                  <span>
                    {h.day}
                    <br />
                    <span className="text-bone/70">{h.time}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="hairline" />

        <div className="flex flex-col items-center justify-between gap-3 py-6 text-xs text-steel sm:flex-row">
          <p>&copy; {new Date().getFullYear()} {studio.name}. All rights reserved.</p>
          <p>Crafted with precision in Mysuru.</p>
        </div>
      </div>
    </footer>
  );
}
