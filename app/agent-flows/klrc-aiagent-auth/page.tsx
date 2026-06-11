import { ScenarioPage } from "@/components/scenarios/ScenarioPage";
import scenarioData from "@/protocols/klrc-aiagent-auth/scenarios/end-to-end-delegation.json";
import { Scenario } from "@/lib/types";

export const metadata = {
  title: "AI Agent Auth: End-to-End Delegation — Token Protocol Explorer",
  description:
    "Interactive visualization of the KLRC AI Agent Authorization flow (draft-klrc-aiagent-auth-00). Step through SPIFFE identity bootstrap, WIMSE WIT exchange, RFC 8693 user delegation, transaction token minting, and MCP tool invocation with Workload Proof Token.",
};

export default function KLRCAgentAuthPage() {
  return <ScenarioPage scenario={scenarioData as unknown as Scenario} />;
}
