import { ScenarioPage } from "@/components/scenarios/ScenarioPage";
import scenarioData from "@/protocols/web-bot-auth/scenarios/key-rotation.json";
import { Scenario } from "@/lib/types";

export const metadata = {
  title: "Web Bot Auth: Key Rotation and Discovery Failure — Token Protocol Explorer",
  description: "Interactive walkthrough of Web Bot Auth key rotation: picking up a new key on demand, retiring the old one, and keeping verification through a directory outage.",
};

export default function WebBotAuthKeyRotationPage() {
  return <ScenarioPage scenario={scenarioData as unknown as Scenario} />;
}
