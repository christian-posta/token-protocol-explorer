import { ScenarioPage } from "@/components/scenarios/ScenarioPage";
import scenarioData from "@/protocols/poppy/scenarios/core-flow.json";
import { Scenario } from "@/lib/types";

export const metadata = {
  title: "Poppy — Discover, Sign In, First Account Call — Token Protocol Explorer",
  description: "Interactive step-by-step visualization of the Personal Agent Protocol (Poppy) 1.0: discover, sign in, first call.",
};

export default function PoppyCoreFlowPage() {
  return <ScenarioPage scenario={scenarioData as unknown as Scenario} />;
}
