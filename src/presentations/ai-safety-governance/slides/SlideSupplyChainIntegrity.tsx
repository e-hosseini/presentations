import { Slide } from '@revealjs/react';
import { BlobMedia } from "../../../components/BlobMedia";
import { asset } from '../../../asset';

export function SlideSupplyChainIntegrity() {
  return (
    <Slide>
      <p className="kicker">11. Supply Chain Integrity</p>
      <h1>Every connector runs with your agent's privileges.</h1>

      <div className="slide-split">
        <div className="slide-split-main">
          <ul className="slide-list">
            <li>Pin and signature-verify connectors, MCP servers, skills, frameworks</li>
            <li>Monitor post-adoption change, including install-time hooks</li>
            <li>Treat any compromise as full credential exposure on every host that loaded it</li>
          </ul>

          <p className="enforcement">
            Enforcement: <strong>artifact registry · CI/CD admission control</strong>
          </p>

          <div className="callout coral">
            <b>LiteLLM</b>, backdoored releases live for minutes-to-hours. Tens of thousands of pulls. Credential harvesting, Kubernetes lateral movement, persistent backdoor. Later stages ran autonomously.
          </div>
        </div>

        <div className="slide-split-media">
          <BlobMedia src={asset("supply-chain-integrity.png")} />
        </div>
      </div>

      <aside className="notes">
        Two consequences worth stating flatly. One: "we patched within hours" is not a control when the exposure window is minutes. Two: uninstalling is not remediation if the credentials it harvested are still valid. This is an unrelated threat class from everything else in Layer 2 — different team, different tooling — which is why it stays its own control.
      </aside>
    </Slide>
  );
}
