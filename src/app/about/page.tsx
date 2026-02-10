import type { Metadata } from "next";
import { AboutContent } from "./AboutContent";

export const metadata: Metadata = {
  title: "About Us — ArthaAI",
  description: "Learn about ArthaAI — the AI-powered platform helping Indian investors make smarter decisions.",
};

export default function AboutPage() {
  return <AboutContent />;
}
