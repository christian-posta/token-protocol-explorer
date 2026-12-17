import { ScenarioPage } from "@/components/scenarios/ScenarioPage";
import scenarioData from "@/protocols/poppy/scenarios/lifecycle.json";
import { Scenario } from "@/lib/types";

export const metadata = {
  title: "Poppy — Refresh, Rotate, Sign Out — Token Protocol Explorer",
  description: "Interactive step-by-step visualization of the Personal Agent Protocol (Poppy) 1.0: refresh, rotate, sign out.",
};

export default function PoppyLifecyclePage() {
  return <ScenarioPage scenario={scenarioData as unknown as Scenario} />;
}
