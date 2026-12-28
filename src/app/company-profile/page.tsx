import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";

// Milestone 1: title-only route. The page body is built in milestone 2.
export const metadata: Metadata = {
  title: "Company Profile",
};

export default function CompanyProfilePage() {
  return <PageHeader title="Company Profile" />;
}
