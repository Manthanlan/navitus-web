export type NavLink = {
  readonly label: string;
  readonly href: string;
};

/** Company details, copied from the live site's header, footer and contact page. */
export const site = {
  name: "Navitus Chemicals Private Limited",
  city: "Nagpur, India",
  phoneLabel: "Call Now",
  phoneDisplay: "+91 9923798770",
  phoneDisplayLong: "(+91) - 9923798770",
  phoneHref: "tel:+919923798770",
  emailLabel: "Email Us",
  email: "info@navituschemicals.co.in",
  emailHref: "mailto:info@navituschemicals.co.in",
  tagline:
    "Navitus Chemicals Private Limited offers a wide array of specialty chemicals.",
  copyright:
    "All Right Reserved \u00A9 2026 Navitus Chemicals Private Limited.",
  credit: "Powered by Glowmint",
  registeredOffice: {
    label: "Registered Office",
    lines: [
      "Plot No. D-19, Mamta Society,",
      "Near H.B. Estate, Sonegaon,",
      "Nagpur 440025",
    ],
  },
  factoryAddress: {
    label: "Factory Address",
    lines: ["Plot no A-24/100 & 105,", "MIDC Umrer,", "Nagpur 441203"],
  },
} as const;

/** Dropdown items under ABOUT US. */
export const aboutLinks: ReadonlyArray<NavLink> = [
  { label: "COMPANY PROFILE", href: "/company-profile" },
  { label: "OUR TEAM", href: "/our-team" },
  { label: "CERTIFICATION", href: "/certification" },
];

/** Top-level links, in the same order as the live navigation. */
export const primaryNav: ReadonlyArray<NavLink> = [
  { label: "HOME", href: "/" },
  { label: "WHY US", href: "/why-us" },
  { label: "OUR QUALITY", href: "/our-quality" },
  { label: "OUR PRODUCT", href: "/our-product" },
  { label: "CAREER", href: "/career" },
  { label: "CONTACT US", href: "/contact-us" },
];
