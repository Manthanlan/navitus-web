import type { Metadata } from "next";
import QualityJourney from "./QualityJourney";

export const metadata: Metadata = { title: "Our Quality" };

export default function OurQualityPage() {
  return <QualityJourney />;
}
