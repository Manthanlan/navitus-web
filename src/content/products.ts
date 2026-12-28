/**
 * Product table data — ONLY the rows that exist in the live HTML
 * (https://navituschemicals.co.in/our-product.html, downloaded 2026-12-27).
 *
 * The live page says "Showing 1 to 10 of 28 entries" but only renders rows
 * 1–10; its inline script, the Wayback Machine capture and the Common Crawl
 * capture contain the same 10 rows. Rows 11–28 could not be recovered from
 * any source and must be supplied by the site owner before the Product page
 * is built (milestone 2). Do not invent rows.
 *
 * Spellings such as "Lumefentrine", "7-Ethyl trytophol" and "(BOC- nitro)"
 * are reproduced exactly as published; see CONTENT-NOTES.md.
 */

export type Product = {
  readonly srNo: number;
  readonly product: string;
  /** "Annual Capacity (MTPA)" value as shown on the live site. */
  readonly capacity: number;
  /** "Therapeutic Uses" column as shown on the live site. */
  readonly uses: string;
};

export const PRODUCT_TOTAL_ENTRIES = 28;
export const PRODUCTS_PER_PAGE = 10;
/** True only once rows 11–28 are provided by the site owner. */
export const PRODUCTS_COMPLETE = false;

export const verifiedProducts: ReadonlyArray<Product> = [
  {
    srNo: 1,
    product: "(2,7-Dichloro-9H-fluoren-4-yl) \u2013 Oxirane",
    capacity: 288,
    uses: "Lumefentrine Intermediate",
  },
  {
    srNo: 2,
    product: "7-Ethyl trytophol",
    capacity: 120,
    uses: "Etodolac starting Material",
  },
  {
    srNo: 3,
    product: "4-n-butyl resorcinol",
    capacity: 12,
    uses: "De-pigmenting agent used in Cosmetics",
  },
  {
    srNo: 4,
    product: "4,7-Dichloroquinoline",
    capacity: 120,
    uses: "Starting material of Chloroquine & Hydroxychloroquine",
  },
  {
    srNo: 5,
    product: "5-Chloro-2-Pentanone",
    capacity: 72,
    uses: "Side chain material of Chloroquine & Hydroxychloroquine",
  },
  {
    srNo: 6,
    product: "Cetyl ethyldimonium ethosulphate",
    capacity: 36,
    uses: "Surfactant used in Hand sanitizers.",
  },
  {
    srNo: 7,
    product: "(2S,3S)-1,2-Epoxy-3-(Boc-amino)-4-phenylbutane",
    capacity: 48,
    uses: "Darunavir Intermediate",
  },
  {
    srNo: 8,
    product: "(2R, 3S)-1,2-Epoxy-3-(Boc-amino)-4-phenylbutane",
    capacity: 48,
    uses: "Atazanavir Intermediate",
  },
  {
    srNo: 9,
    product:
      "tert-Butyl(2S,3R)-3-hydroxy-4-(N-isobutyl-4-nitrophenyl sulfonamido)-1-phenylbutan-2-ylcarbamate (BOC- nitro)",
    capacity: 60,
    uses: "Darunavir Intermediate",
  },
  {
    srNo: 10,
    product: "2-Carboxy benzaldehyde",
    capacity: 36,
    uses: "Hydralazine starting material",
  },
];
