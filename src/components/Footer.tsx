import Link from "next/link";
import SiteLogo from "@/components/ui/SiteLogo";
import { Mail, Phone, MapPin } from "lucide-react";
import { SocialBrandIcon } from "@/components/ui/SocialBrandIcon";
import { siteEmails } from "@/lib/siteContact";

const footerLinks = {
  Explore: [
    { href: "/enclave", label: "CHP Enclave" },
    { href: "/gateways", label: "Associate with CHP" },
    { href: "/camps", label: "Holiday Camps" },
    { href: "/treks", label: "Himalayan Treks" },
    { href: "/accommodation", label: "Accommodation" },
    { href: "/gallery", label: "Gallery" },
  ],

  Offerings: [
    { href: "/second-home", label: "Second Home" },
    { href: "/facilities", label: "Facilities" },
    { href: "/purpose-driven-space", label: "Purpose Driven Space" },
    { href: "/business-investment", label: "Business & Investment" },
    { href: "/growth-partner", label: "CHP Growth Partner" },
    { href: "/comet-educational-services", label: "Comet Educational Services" },
    { href: "/sanaatan-isht-dev-sthal", label: "Sanatan Dev Sthal" },
  ],

  Popular: [
    {
      href: "/treks/khalia-top-trek",
      label: "Khalia Top Trek",
    },
    {
      href: "/treks/panchachuli-base-camp-trek",
      label: "Panchachuli Base Camp",
    },
    {
      href: "/treks/adi-kailash-om-parvat-trek",
      label: "Adi Kailash Om Parvat",
    },
    {
      href: "/treks/chandika-ghat-trek",
      label: "Chandika Ghat Trek",
    },
    {
      href: "/treks/milam-glacier-trek",
      label: "Milam Glacier Trek",
    },
  ],
};

const socials = [
  {
    href: "https://www.linkedin.com/in/ram-datt-bhatt-06122818/",
    label: "LinkedIn",
    brand: "linkedin" as const,
  },
  {
    href: "https://www.instagram.com/chphimalayanparadise/",
    label: "Instagram",
    brand: "instagram" as const,
  },
  {
    href: "https://www.youtube.com/@CHP_2316",
    label: "YouTube",
    brand: "youtube" as const,
  },
  {
    href: "https://www.facebook.com/groups/1844944899612110",
    label: "Facebook",
    brand: "facebook" as const,
  },
];

export function Footer() {
  return (
    <footer className="border-t border-green-900/20 bg-[#173f32] text-slate-200">
      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-8">

          {/* Brand column */}
          <div className="lg:col-span-2">
            <Link
              href="/"
              className="inline-block mb-5 transition-transform duration-200 hover:scale-[1.02]"
              aria-label="CHP Himalayan Paradise Home"
            >
              <div className="bg-white/95 backdrop-blur-sm p-2 rounded-xl inline-flex items-center shadow-md border border-white/20">
                <SiteLogo
                  src="https://gmnnifngyjjksorcziow.supabase.co/storage/v1/object/public/images/website-images/79abc1c0-afd2-4cfe-bfe3-c8ce0b20faf5-chatgpt-image-aug-31-2026-11-56-21-pm.png"
                  alt="CHP Himalayan Paradise"
                  width={200}
                  height={60}
                  className="h-12 sm:h-14 w-auto object-contain"
                />
              </div>
            </Link>

            <p className="text-slate-400 text-sm leading-relaxed max-w-xs mb-6">
              Immersive Himalayan travel experiences — holiday camps, guided
              treks, wellness retreats, and cultural adventures in the heart of
              the Indian Himalayas.
            </p>

            {/* Contact */}
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-green-400 mt-0.5 shrink-0" />

                <span className="text-slate-400">
                  Pithoragarh,
                  <br />
                  Uttarakhand 262501, India
                </span>
              </li>

              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-green-400 shrink-0" />

                <a
                  href="tel:+919949994989"
                  className="text-slate-400 hover:text-white transition-colors"
                >
                  +91 99499 94989
                </a>
              </li>

              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-green-400 shrink-0" />

                <a
                  href={`mailto:${siteEmails.contactPage}`}
                  className="text-slate-400 hover:text-white transition-colors"
                >
                  {siteEmails.contactPage}
                </a>
              </li>
            </ul>

            {/* Socials */}
            <div className="flex gap-3 mt-6">
              {socials.map(({ href, label, brand }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  title={label}
                  className="w-9 h-9 rounded-full bg-slate-800 hover:bg-green-900 flex items-center justify-center text-slate-400 hover:text-white transition-all duration-200"
                >
                  <SocialBrandIcon
                    name={brand}
                    className="w-4 h-4"
                  />
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h3 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">
                {title}
              </h3>

              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-slate-400 hover:text-white text-sm transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">

          <p>
            © {new Date().getFullYear()} CHP Himalayan Paradise. All rights
            reserved.
          </p>

          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="#"
              className="hover:text-slate-300 transition-colors"
            >
              Privacy Policy
            </Link>

            <Link
              href="#"
              className="hover:text-slate-300 transition-colors"
            >
              Terms of Service
            </Link>

            <Link
              href="#"
              className="hover:text-slate-300 transition-colors"
            >
              Cookie Policy
            </Link>
            <Link href="/staff" className="hover:text-slate-300 transition-colors">Admin Panel</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
