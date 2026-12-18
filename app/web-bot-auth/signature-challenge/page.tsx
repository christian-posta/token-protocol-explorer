import { ScenarioPage } from "@/components/scenarios/ScenarioPage";
import scenarioData from "@/protocols/web-bot-auth/scenarios/signature-challenge.json";
import { Scenario } from "@/lib/types";

export const metadata = {
  title: "Web Bot Auth: Accept-Signature Challenge, Nonce and Replay — Token Protocol Explorer",
  description: "Interactive walkthrough of a Web Bot Auth signature challenge: 403 with Accept-Signature, signing to order with an origin nonce, and 429 on a replayed signature.",
};

export default function WebBotAuthSignatureChallengePage() {
  return <ScenarioPage scenario={scenarioData as unknown as Scenario} />;
}
