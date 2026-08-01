import { Slide } from '@revealjs/react';
import { BlobMedia } from "../../../components/BlobMedia";
import { asset } from '../../../asset';

export function SlideProviderGovernance() {
  return (
    <Slide>
      <p className="kicker">12. Provider Governance</p>
      <h1>Choose deliberately. Pin explicitly. Contract precisely.</h1>

      <div className="slide-split">
        <div className="slide-split-main">
          <ul className="slide-list">
            <li>Approved model list, pinned versions, documented evaluation basis</li>
            <li>Version changes go through change control, not a floating alias</li>
            <li>Terms on retention, training use, sub-processing, processing location</li>
          </ul>

          <p className="enforcement">
            Enforcement: <strong>vendor change control · procurement attestation</strong>
          </p>

          <div className="callout">
            One control on this layer is the finding, not an omission.
          </div>
        </div>

        <div className="slide-split-media">
          <BlobMedia src={asset("provider-governance.png")} />
        </div>
      </div>

      <aside className="notes">
        You can't change model behavior — only which behavior you accepted and when it's allowed to change. An unpinned alias makes the vendor's release calendar your change-management process. Then make the structural point: everything else you'd want here is enforced upstream, in systems you own. That sets up the close.
      </aside>
    </Slide>
  );
}
