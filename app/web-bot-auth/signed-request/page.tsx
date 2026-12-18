import { ScenarioPage } from "@/components/scenarios/ScenarioPage";
import scenarioData from "@/protocols/web-bot-auth/scenarios/signed-request.json";
import { Scenario } from "@/lib/types";

export const metadata = {
  title: "Web Bot Auth: Signed Request and Key Discovery — Token Protocol Explorer",
  description: "Interactive walkthrough of Web Bot Auth: an agent signs a request with HTTP Message Signatures and the origin resolves its key directory, checks the directory's own signature, and verifies the request.",
};

export default function WebBotAuthSignedRequestPage() {
  return <ScenarioPage scenario={scenarioData as unknown as Scenario} />;
}
