import { Slide } from '@revealjs/react';
import { BlobMedia } from "../../../components/BlobMedia";
import { asset } from '../../../asset';

export function SlideEgressControl() {
  return (
    <Slide>
      <p className="kicker">7. Egress Control</p>
      <h1>An agent can't leak what it can't send</h1>

      <div className="slide-split">
        <div className="slide-split-main">
          <ul className="slide-list">
            <li>Enumerate and restrict every outbound channel</li>
            <li>Private data + untrusted content together → deny or broker external send</li>
            <li>Define what data classes may reach each provider</li>
            <li>Trusted destinations still can leak</li>
          </ul>

          <p className="enforcement">
            Enforcement: <br /><strong>policy engine · tool allowlist · PII redacting</strong>
          </p>

          <div className="callout">
          Three things make an agent exploitable: private data, untrusted content, and a way out. You usually can't remove the first two.
          </div>
        </div>

        <div className="slide-split-media">
          <BlobMedia src={asset("egress-control.png")} />
        </div>
      </div>

      <aside className="notes">
        Agents exist to touch data and you can't fully exclude untrusted content from useful work — so egress is usually the only removable leg. Important nuance: EchoLeak exfiltrated through a trusted, allowlisted Microsoft domain, so conventional filtering saw nothing wrong. Judge allowlists by what they let an agent send, not by whether the destination is reputable. Note also that context is assembled dynamically, so what reaches your provider is often not what any human approved.
      </aside>
    </Slide>
  );
}
