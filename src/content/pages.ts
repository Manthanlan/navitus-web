/**
 * All Home page copy, copied word for word from
 * https://navituschemicals.co.in/ (downloaded 2026-12-27).
 *
 * Deliberately preserved as-is (including typos and spacing quirks):
 *  - "Steriod" in the hero sub-line
 *  - "Import" capitalised in the vision statement
 *  - "Industry Achivements" heading
 *  - straight double quotes around "Make in India"
 *
 * Injected spam links from the live About paragraph
 * (clonesrolex.com / replichediorologi.com) are NOT included here.
 */

export const home = {
  metaDescription:
    "Navitus Chemicals Private Limited offers a wide array of specialty chemicals.",

  hero: {
    title: "Trusted Leader in High Purity Chemicals and Reagents.",
    subtitle:
      "Provides you the best range of Chemical Powder, Steriod & Industrial Chemical in Nagpur",
    cta: "CONTACT US",
    ctaHref: "/contact-us",
  },

  welcome: {
    title: "Welcome to Navitus Chemicals Private Limited, Nagpur, India.",
    cta: "CONTACT US",
    ctaHref: "/contact-us",
  },

  about: {
    // "Navitus Chemicals Private Limited" is emphasised visually (bold), same words.
    lead: "Navitus Chemicals Private Limited",
    body: " focuses on delivering innovative solutions tailored to meet the unique needs of its clients. By offering a comprehensive portfolio of high-performance specialty chemicals, the company serves industries ranging from pharmaceuticals, agrochemicals, and paints to water treatment and textiles. Navitus Chemicals is committed to sustainability and environmentally friendly practices, ensuring that its products not only enhance operational efficiency but also reduce environmental impact. The company's state-of-the-art research and development centre drives continuous innovation, enabling it to stay at the forefront of industry trends and technological advancements.",
  },

  achievements: {
    // Live heading spelling is "Achivements" — kept deliberately, see CONTENT-NOTES.md.
    title: "Industry Achivements",
  },
} as const;

export type CategoryIconName =
  | "agro"
  | "pharma"
  | "paints"
  | "dyes"
  | "textile"
  | "construction";

export const categories: ReadonlyArray<{
  readonly label: string;
  readonly icon: CategoryIconName;
}> = [
  { label: "Agro Chemicals", icon: "agro" },
  { label: "Pharmaceuticals", icon: "pharma" },
  { label: "Paints & Inks", icon: "paints" },
  { label: "Dyes & Pigments", icon: "dyes" },
  { label: "Textile", icon: "textile" },
  { label: "Construction", icon: "construction" },
];

export type VisionCard = {
  readonly title: string;
  readonly body: string;
  readonly image: string;
};

/** "OUR VISION", "GOALS & OBJECTIVES" and "OUR MISSION" cards. */
export const visionMission: ReadonlyArray<VisionCard> = [
  {
    title: "OUR VISION",
    body: "Navitus Chemicals Private Limited is adopting a business-wide approach to quality and transparency that will serve as the cornerstone of its growth and success. The company aims to manufacture intermediates that have traditionally been Imported from other countries focusing on delivering comparable or superior quality at competitive prices.",
    image: "/images/vision.jpg",
  },
  {
    title: "GOALS & OBJECTIVES",
    body: 'Navitus Chemicals Private Limited aims to venture into the manufacturing of intermediates in India, with an unwavering commitment to maintaining the highest quality standards. The company is dedicated to positioning itself at the forefront of the intermediates sector, thereby promoting the "Make in India" initiative through innovative solutions that address market challenges.',
    image: "/images/goals.jpg",
  },
  {
    title: "OUR MISSION",
    body: "Navitus Chemicals Private Limited, to become a leading global intermediates manufacturing company and knowledge resource centre with a focus on quality and innovation.",
    image: "/images/mission.jpg",
  },
];

export type StatIconName = "users" | "package" | "calendar";

export const achievements: ReadonlyArray<{
  readonly label: string;
  readonly value: number;
  readonly suffix: string;
  readonly icon: StatIconName;
}> = [
  { label: "Satisfied Clients", value: 100, suffix: "+", icon: "users" },
  { label: "Products", value: 25, suffix: "+", icon: "package" },
  { label: "Years Of Experience", value: 30, suffix: "+", icon: "calendar" },
];
