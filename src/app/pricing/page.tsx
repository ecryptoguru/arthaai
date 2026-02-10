import type { Metadata } from "next";
import { PricingContent } from "./PricingContent";

export const metadata: Metadata = {
  title: "Pricing — ArthaAI",
  description: "Choose the right plan for your stock research needs. Start free, upgrade anytime.",
};

export default function PricingPage() {
  return <PricingContent />;
}
