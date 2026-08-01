import { Slide } from '@revealjs/react';
import { BlobMedia } from "../../../components/BlobMedia";
import { asset } from '../../../asset';

export function SlideIdentityEntitlements() {
  return (
    <Slide>
      <p className="kicker">4. Identity &amp; Entitlements</p>
      <h1>One identity per agent</h1>

      <div className="slide-split">
        <div className="slide-split-main">
          <ul className="slide-list">
            <li>Distinct agent identity (OBH, Workload)</li>
            <li>Explicit delegation: which principal, what scope, until when</li>
            <li>Entitlements bound to the agent identity</li>
          </ul>

          <p className="enforcement">
            Enforcement: <br /><strong>identity provider · workload identity federation · OAuth token exchange</strong>
          </p>

          <div className="callout">
            <b>~22%</b> treat agents as independent identities. <b>~46%</b> still use shared keys agent-to-agent.
          </div>
        </div>

        <div className="slide-split-media">
          <BlobMedia src={asset("agent-identity.png")} />
        </div>
      </div>

      <aside className="notes">
        The value here isn't least privilege — that's the next slide. It's attribution and granular revocation. With a shared key, every log line reads the same and you can't disable the compromised agent without disabling everything. Singapore's IMDA framework made per-agent verifiable identity a requirement; NIST's NCCoE describes the current state as agents deployed as generic service accounts with no accountability controls.
      </aside>
    </Slide>
  );
}
