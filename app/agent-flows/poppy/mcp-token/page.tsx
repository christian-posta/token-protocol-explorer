import { ScenarioPage } from "@/components/scenarios/ScenarioPage";
import scenarioData from "@/protocols/poppy/scenarios/mcp-token.json";
import { Scenario } from "@/lib/types";

export const metadata = {
  title: "Poppy — Token for an MCP Server — Token Protocol Explorer",
  description: "Interactive step-by-step visualization of the Personal Agent Protocol (Poppy) 1.0: token for an mcp server.",
};

export default function PoppyMcpTokenPage() {
  return <ScenarioPage scenario={scenarioData as unknown as Scenario} />;
}
