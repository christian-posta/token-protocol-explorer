import { ScenarioPage } from "@/components/scenarios/ScenarioPage";
import scenarioData from "@/protocols/poppy/scenarios/blind-signing.json";
import { Scenario } from "@/lib/types";

export const metadata = {
  title: "Poppy — Blind-Signed Delegation (§10.7) — Token Protocol Explorer",
  description: "Interactive step-by-step visualization of the Personal Agent Protocol (Poppy) 1.0: blind-signed delegation (§10.7).",
};

export default function PoppyBlindSigningPage() {
  return <ScenarioPage scenario={scenarioData as unknown as Scenario} />;
}
