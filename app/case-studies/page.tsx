import { Metadata } from "next";
import CaseStudiesClient from "./CaseStudiesClient";

export const metadata: Metadata = {
  title: "B2B & SaaS Case Studies | Axenra Technologies",
  description: "Read real success stories of B2B and SaaS businesses that scaled organic growth, optimized paid search acquisition, and reduced CAC using our marketing strategies.",
  alternates: {
    canonical: "/case-studies/",
  }
};

export default function CaseStudiesPage() {
  return <CaseStudiesClient />;
}
