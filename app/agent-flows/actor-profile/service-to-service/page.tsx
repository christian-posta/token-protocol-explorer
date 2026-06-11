import { ScenarioPage } from "@/components/scenarios/ScenarioPage";
import scenarioData from "@/protocols/actor-profile/scenarios/service-to-service.json";
import { Scenario } from "@/lib/types";

export const metadata = {
  title: "Actor Profile: Service-to-Service Delegation — Token Protocol Explorer",
  description:
    "Interactive walkthrough of the baseline service-to-service delegation example from draft-mcguinness-oauth-actor-profile-00 (Appendix A). Watch the `act` claim transform from single-hop to nested multi-hop across a Token Exchange.",
};

export default function ActorProfileS2SPage() {
  return <ScenarioPage scenario={scenarioData as unknown as Scenario} />;
}
