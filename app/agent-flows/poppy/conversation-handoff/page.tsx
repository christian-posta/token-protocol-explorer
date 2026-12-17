import { ScenarioPage } from "@/components/scenarios/ScenarioPage";
import scenarioData from "@/protocols/poppy/scenarios/conversation-handoff.json";
import { Scenario } from "@/lib/types";

export const metadata = {
  title: "Poppy — Conversation and Handoff — Token Protocol Explorer",
  description: "Interactive step-by-step visualization of the Personal Agent Protocol (Poppy) 1.0: conversation and handoff.",
};

export default function PoppyConversationHandoffPage() {
  return <ScenarioPage scenario={scenarioData as unknown as Scenario} />;
}
