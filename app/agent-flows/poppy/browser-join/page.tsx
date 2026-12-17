import { ScenarioPage } from "@/components/scenarios/ScenarioPage";
import scenarioData from "@/protocols/poppy/scenarios/browser-join.json";
import { Scenario } from "@/lib/types";

export const metadata = {
  title: "Poppy — Browser Join — Token Protocol Explorer",
  description: "Interactive step-by-step visualization of the Personal Agent Protocol (Poppy) 1.0: browser join.",
};

export default function PoppyBrowserJoinPage() {
  return <ScenarioPage scenario={scenarioData as unknown as Scenario} />;
}
