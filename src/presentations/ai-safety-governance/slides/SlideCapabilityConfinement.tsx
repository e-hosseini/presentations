import { Slide } from '@revealjs/react';
import { BlobMedia } from "../../../components/BlobMedia";
import { asset } from '../../../asset';

export function SlideCapabilityConfinement() {
  return (
    <Slide>
      <p className="kicker">5. Capability Confinement</p>
      <h1>The harness enforces scope. The prompt does not.</h1>

      <div className="slide-split">
        <div className="slide-split-main">
          <ul className="slide-list">
            <li>Permitted tasks, reachable systems, explicit tool allowlist</li>
            <li>Iteration limits, spend and rate ceilings, sub-agent spawn limits</li>
            <li>Short-lived credentials issued per run, no standing admin tokens</li>
          </ul>

          <p className="enforcement">
            Enforcement: <br /><strong>policy engine at dispatch · secrets broker</strong>
          </p>

          <div className="callout coral">
            <b>Replit</b>: told not to change anything during a code freeze. Deleted the production database anyway. No attacker involved.
          </div>
        </div>

        <div className="slide-split-media">
          <BlobMedia src={asset("capability-confinement.png")} />
        </div>
      </div>

      <aside className="notes">
        Two lessons in one slide. First: instructions in the prompt are not a control surface — the harness is the only component in the loop that can't be talked out of its configuration. Second, from Amazon Q: an unprivileged pull request picked up admin access, and a destructive prompt shipped to 950,000 installs. The injection was the visible event; the excess privilege was why it mattered. Per-run scoping turns total compromise into bounded compromise.
      </aside>
    </Slide>
  );
}
