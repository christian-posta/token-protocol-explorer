import { ScenarioPage } from "@/components/scenarios/ScenarioPage";
import scenarioData from "@/protocols/web-bot-auth/scenarios/remote-browser.json";
import { Scenario } from "@/lib/types";

export const metadata = {
  title: "Web Bot Auth: Agent and Remote Browser (Two Signatures) — Token Protocol Explorer",
  description: "Interactive walkthrough of Web Bot Auth multiple signatures: an agent and the remote browser it drives each sign one request, and the origin verifies each on its own.",
};

export default function WebBotAuthRemoteBrowserPage() {
  return <ScenarioPage scenario={scenarioData as unknown as Scenario} />;
}
