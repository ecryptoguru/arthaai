import type { Metadata } from "next";
import { ChatPlaceholder } from "./ChatPlaceholder";

export const metadata: Metadata = {
  title: "Ask ArthaAI — AI Stock Analysis",
  description: "Chat with ArthaAI to get instant AI-powered stock analysis for Indian markets.",
};

export default function ChatPage() {
  return <ChatPlaceholder />;
}
