import Image from "next/image";
import { Download, Globe, Mail, MapPin, MessageCircle, PhoneCall } from "lucide-react";

const company = {
  name: "FARWOOD",
  tagline: "Vakwerk zonder gedoe",
  websiteHref: "https://farwood-timmerwerken.nl/",
  phone: "+31 6 85522756",
  phoneHref: "tel:+31685522756",
  whatsapp: "+31 6 85522756",
  whatsappHref: "https://wa.me/31685522756",
  email: "Farwoodtimmerwerken@gmail.com",
  location: "Groningen, Netherlands",
  logoSrc: "/branding/farwood-logo.png",
  logoAlt: "FARWOOD logo"
};

const emailSubject = "New inquiry for FARWOOD";
const emailBody = "Hello FARWOOD,%0D%0A%0D%0AI would like to discuss...";
const emailHref = `mailto:${company.email}?subject=${encodeURIComponent(emailSubject)}&body=${emailBody}`;

const vCard = `BEGIN:VCARD
VERSION:3.0
N:FARWOOD
FN:FARWOOD
ORG:FARWOOD
EMAIL:${company.email}
TEL;TYPE=CELL:${company.whatsapp.replace(/\s+/g, "")}
URL:${company.websiteHref}
ADR;TYPE=WORK:;;Groningen;;;Netherlands
END:VCARD`;

const actions = [
  {
    label: "Call",
    href: company.phoneHref,
    icon: PhoneCall,
    helper: company.phone
  },
  {
    label: "Visit Website",
    href: company.websiteHref,
    icon: Globe,
    helper: "farwood-timmerwerken.nl"
  },
  {
    label: "WhatsApp",
    href: company.whatsappHref,
    icon: MessageCircle,
    helper: company.whatsapp
  },
  {
    label: "Email",
    href: emailHref,
    icon: Mail,
    helper: company.email
  }
];

export default function Home() {
  return (
    <main className="relative mx-auto flex min-h-screen w-full max-w-xl flex-col items-center justify-center px-4 py-10 sm:px-6">
      <section className="fade-slide-up w-full rounded-4xl border border-white/10 bg-white/5 p-6 shadow-2xl backdrop-blur-md sm:p-8">
        <div className="mx-auto mb-8 flex w-full max-w-[320px] items-center justify-center rounded-3xl border border-emerald-400/30 bg-slate-950/75 px-4 py-3 shadow-glow">
          <Image
            src={company.logoSrc}
            alt={company.logoAlt}
            width={640}
            height={300}
            className="h-auto w-full object-contain"
            priority
          />
        </div>

        <header className="text-center">
          <p className="mb-2 text-xs uppercase tracking-[0.28em] text-emerald-300/80">Digital Business Card</p>
          <h1 className="font-[var(--font-display)] text-4xl font-semibold tracking-tight text-slate-100 sm:text-5xl">
            {company.name}
          </h1>
          <p className="mx-auto mt-3 max-w-sm text-sm leading-relaxed text-slate-300">{company.tagline}</p>
        </header>

        <div className="fade-slide-up-delay mt-8 grid gap-3">
          {actions.map(({ label, href, icon: Icon, helper }) => (
            <a
              key={label}
              href={href}
              target={href.startsWith("http") ? "_blank" : undefined}
              rel={href.startsWith("http") ? "noreferrer" : undefined}
              className="group flex items-center justify-between rounded-2xl border border-white/10 bg-slate-900/75 px-5 py-4 shadow-lg transition-all duration-300 hover:-translate-y-0.5 hover:border-emerald-300/40 hover:bg-slate-900 hover:shadow-glow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
            >
              <span className="flex items-center gap-3">
                <span className="rounded-xl border border-emerald-300/30 bg-emerald-400/10 p-2 text-emerald-300 transition-colors duration-300 group-hover:bg-emerald-400/20">
                  <Icon size={20} />
                </span>
                <span>
                  <span className="block text-base font-medium text-slate-100">{label}</span>
                  <span className="block text-xs text-slate-400">{helper}</span>
                </span>
              </span>
              <span className="text-sm text-emerald-300/80">Open</span>
            </a>
          ))}
        </div>

        <div className="fade-slide-up-delay-2 mt-4">
          <a
            href={`data:text/vcard;charset=utf-8,${encodeURIComponent(vCard)}`}
            download="farwood-contact.vcf"
            className="flex items-center justify-center gap-3 rounded-2xl border border-emerald-300/30 bg-emerald-500/15 px-5 py-4 text-sm font-semibold text-emerald-100 transition-all duration-300 hover:bg-emerald-500/25 hover:shadow-glow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
          >
            <Download size={18} />
            <span className="text-center leading-tight">
              <span className="block">Save FARWOOD Contact</span>
            </span>
          </a>
        </div>

        <footer className="mt-6 flex items-center justify-center gap-2 text-sm text-slate-400">
          <MapPin size={16} className="text-emerald-300" />
          <span>{company.location}</span>
        </footer>
      </section>
    </main>
  );
}
