import { Slide } from '@revealjs/react';
import { BlobMedia } from "../../../components/BlobMedia";
import { asset } from '../../../asset';

export function SlideRegistryOwnership() {
  return (
    <Slide>
      <p className="kicker">3. Registry &amp; Ownership</p>
      <h1>If it isn't listed, it doesn't run</h1>

      <div className="slide-split">
        <div className="slide-split-main">
          <ul className="slide-list">
            <li>All entry points registered: UI, API, webhook, cron, queue, agent-to-agent</li>
            <li>One named person responsible for each agent, and a set date to review it</li>
            <li>Unlisted start points are blocked · agents with no owner are switched off</li>
          </ul>

          <p className="enforcement">
            Enforcement: <br />
            <strong>API gateway · agent registry · deployment gate</strong>
          </p>

          <div className="callout">
            <b>~86%</b> of organizations have agents in production that never passed a security review. (Gravitee 2026)
          </div>
        </div>

        <div className="slide-split-media">
          <BlobMedia src={asset("registry-ownership.png")} />
        </div>
      </div>

      <aside className="notes">
        Governance at the consumption layer fails on awareness, not policy.
        The agent someone wired into a shared inbox last quarter isn't covered by anything you wrote. 
        And registration without an owner is just a list — scopes drift, allowlists grow, alerts need
         somebody whose job it is to answer them. Low single digits of organizations have a named 
         accountable person. Cheapest control here, most often skipped.
      </aside>
    </Slide>
  );
}
