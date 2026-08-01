import { Slide } from '@revealjs/react';
import { BlobMedia } from "../../../components/BlobMedia";
import { asset } from '../../../asset';

export function SlideActionAuthorization() {
  return (
    <Slide>
      <p className="kicker">6. Action Authorization</p>
      <h1>Approval must show the resolved effect</h1>

      <div className="slide-split">
        <div className="slide-split-main">
          <ul className="slide-list">
            <li>Synchronous approval for consequential and irreversible calls</li>
            <li>Display resolved: canonical paths, real recipients, real amounts</li>
            <li>Approval binds to the call, not the session</li>
          </ul>

          <p className="enforcement">
            Enforcement: <br /><strong>tool-call interceptor · resolution before display</strong>
          </p>

          <div className="callout coral">
            <b>GhostApproval</b>: Wiz Research, July 2026
          </div>
        </div>

        <div className="slide-split-media">
          <BlobMedia src={asset("action-authorization.png")} />
        </div>
      </div>

      <aside className="notes">
        Run it live. Ask for hands on build 1 — most will approve. Reveal build 2. That's GhostApproval: six major coding assistants, symlink disguised as a config file, writes landing in SSH authorized-keys, remote code execution — with the dialog showing only the harmless name. Say the key sentence out loud: this is not an oversight failure. Oversight was present. It's a disclosure-integrity failure, which is exactly why it dies if you fold it into a generic "human oversight" principle. Vendor response was uneven — some patched with CVEs, some hadn't at disclosure, one called it outside its threat model. Which is why resolution happens at your interceptor.
      </aside>
    </Slide>
  );
}
