import type { Metadata } from "next";
import ChatDrawerView from "@/components/earlier/ChatDrawerView";

export const metadata: Metadata = { title: "Original chat drawer | DM Portal" };

export default function ChatDrawerPage() {
  return <ChatDrawerView />;
}
