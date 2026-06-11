import { ScenarioPage } from "@/components/scenarios/ScenarioPage";
import scenarioData from "@/protocols/actor-profile/scenarios/cross-domain-ai-agent.json";
import { Scenario } from "@/lib/types";

export const metadata = {
  title: "Actor Profile: Cross-Domain AI Agent Flow — Token Protocol Explorer",
  description:
    "Interactive walkthrough of the cross-domain AI agent delegation example from draft-mcguinness-oauth-actor-profile-00 (Appendix B). ID Token → ID-JAG → Access Token → Transaction Token across two trust domains, with the actor chain growing at each presenter rotation.",
};

export default function ActorProfileCrossDomainPage() {
  return <ScenarioPage scenario={scenarioData as unknown as Scenario} />;
}
