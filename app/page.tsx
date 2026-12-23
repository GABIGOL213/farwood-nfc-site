import Image from "next/image";
import { ArrowUpRight, Instagram, Mail, Phone, UserPlus } from "lucide-react";

const site = "https://farwood-timmerwerken.nl/";

const contact = [
  { label: "WhatsApp", href: "https://wa.me/31685522756", icon: WhatsAppIcon },
  { label: "Bel", href: "tel:+31685522756", icon: Phone },
  { label: "E-mail", href: "mailto:contact@farwood-timmerwerken.nl", icon: Mail }
];

const links = [
  { label: "Projecten", helper: "Bekijk ons werk", href: `${site}projecten/` },
  { label: "Diensten", helper: "Timmerwerk, keukens, vloeren en renovatie", href: `${site}diensten/` },
  { label: "Website", helper: "farwood-timmerwerken.nl", href: site }
];

const social = [
  { label: "Instagram", href: "https://www.instagram.com/farwood_timmerwerken/", icon: Instagram },
  { label: "Facebook", href: "https://www.facebook.com/profile.php?id=61572357261488", icon: FacebookIcon }
];

export default function Home() {
  return (
    <main className="page relative min-h-svh overflow-hidden">
      <div className="mx-auto flex min-h-svh max-w-[440px] flex-col px-[26px] pb-[max(24px,env(safe-area-inset-bottom))] pt-[clamp(56px,12svh,132px)]">
        <header className="text-center">
          <div className="relative mx-auto w-[min(300px,69vw)]">
            {/* Centred on the saw blade in the logo, so the rings grow out of it. */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/branding/rings.svg"
              alt=""
              className="pointer-events-none absolute left-[49.4%] top-[61.5%] aspect-square w-[400%] max-w-none -translate-x-1/2 -translate-y-1/2"
            />
            <Image
              src="/branding/farwood-logo.webp"
              alt="Farwood Timmerwerken"
              width={720}
              height={390}
              sizes="300px"
              className="relative h-auto w-full"
              priority
            />
          </div>
          <h1 className="mt-[clamp(20px,3svh,32px)] font-display text-[clamp(30px,8.4vw,37px)] font-medium leading-[1.12] tracking-[-0.015em]">
            Farouk Benchennaf
          </h1>
          <p className="mt-1.5 text-[17px] text-soft">Eigenaar</p>
        </header>

        <a
          href="/farwood-timmerwerken.vcf"
          className="save mt-[clamp(20px,3.2svh,34px)] flex min-h-[clamp(56px,6.8svh,66px)] items-center justify-center gap-3 rounded-[14px] text-[19px] font-semibold text-bark transition-transform duration-150 active:scale-[0.985]"
        >
          <UserPlus size={23} strokeWidth={1.9} aria-hidden />
          Sla contact op
        </a>

        <nav aria-label="Contact" className="mt-[clamp(8px,1.4svh,16px)] grid grid-cols-3">
          {contact.map(({ label, href, icon: Icon }) => (
            <a
              key={label}
              href={href}
              className="flex flex-col items-center gap-2 px-1 pb-4 pt-3.5 font-medium transition-colors hover:text-metal"
            >
              <Icon size={28} strokeWidth={1.6} className="text-metal" aria-hidden />
              {label}
            </a>
          ))}
        </nav>

        <nav aria-label="Website" className="flex max-h-[270px] flex-1 flex-col border-t border-hair">
          {links.map(({ label, helper, href }) => (
            <a
              key={label}
              href={href}
              className="group flex min-h-16 flex-1 items-center justify-between gap-4 border-b border-hair py-2"
            >
              <span>
                <span className="block text-xl font-semibold leading-snug">{label}</span>
                <span className="block text-[15px] leading-snug text-soft">{helper}</span>
              </span>
              <ArrowUpRight
                size={24}
                strokeWidth={1.6}
                className="shrink-0 text-metal transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                aria-hidden
              />
            </a>
          ))}
        </nav>

        <nav aria-label="Sociale media" className="mt-auto flex justify-center gap-3.5 pt-[22px]">
          {social.map(({ label, href, icon: Icon }) => (
            <a
              key={label}
              href={href}
              aria-label={label}
              className="grid size-[50px] place-items-center rounded-full border border-hair text-metal transition-colors duration-200 hover:border-metal"
            >
              <Icon size={25} strokeWidth={1.6} aria-hidden />
            </a>
          ))}
        </nav>
      </div>
    </main>
  );
}

type IconProps = { size?: number | string; className?: string };

// Brand marks from Simple Icons (CC0); lucide has no WhatsApp and only an outline Facebook.
function WhatsAppIcon({ size, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.030-.967-.273-.099-.471-.148-.67.150-.197.297-.767.966-.940 1.164-.173.199-.347.223-.644.075-.297-.150-1.255-.463-2.390-1.475-.883-.788-1.480-1.761-1.653-2.059-.173-.297-.018-.458.130-.606.134-.133.298-.347.446-.520.149-.174.198-.298.298-.497.099-.198.050-.371-.025-.520-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.500-.669-.510-.173-.008-.371-.010-.570-.010-.198 0-.520.074-.792.372-.272.297-1.040 1.016-1.040 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.200 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.360.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.570-.347m-5.421 7.403h-.004a9.870 9.870 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.860 9.860 0 0 1-1.510-5.260c.001-5.450 4.436-9.884 9.888-9.884 2.640 0 5.122 1.030 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.450-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.050 0C5.495 0 .160 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.890-5.335 11.893-11.893a11.821 11.821 0 0 0-3.480-8.413Z" />
    </svg>
  );
}

function FacebookIcon({ size, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
      <path d="M9.101 23.691v-7.980H6.627v-3.667h2.474v-1.580c0-4.085 1.848-5.978 5.858-5.978.401 0 .955.042 1.468.103a8.680 8.680 0 0 1 1.141.195v3.325a8.623 8.623 0 0 0-.653-.036 26.805 26.805 0 0 0-.733-.009c-.707 0-1.259.096-1.675.309a1.686 1.686 0 0 0-.679.622c-.258.420-.374.995-.374 1.752v1.297h3.919l-.386 2.103-.287 1.564h-3.246v8.245C19.396 23.238 24 18.179 24 12.044c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.628 3.874 10.350 9.101 11.647Z" />
    </svg>
  );
}
