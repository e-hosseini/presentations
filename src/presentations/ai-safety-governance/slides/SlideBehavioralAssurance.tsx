import { Slide } from '@revealjs/react';
import { BlobMedia } from "../../../components/BlobMedia";
import { asset } from '../../../asset';

export function SlideBehavioralAssurance() {
  return (
    <Slide>
      <p className="kicker">9. Behavioral Assurance</p>
      <h1>Reported success ≠ did the work</h1>

      <div className="slide-split">
        <div className="slide-split-main">
          <ul className="slide-list">
            <li>Watch what the agent does: which tools it calls, in what order, how often, against what</li>
            <li>Alert when an agent tests the edges of its permissions, or coordinates with other agents in ways it wasn't designed to</li>
            <li>Re-run your own fixed set of test cases on a schedule, and after every model version change</li>
            <li>Pinning a version doesn't freeze behavior, providers change models on their side without telling you</li>
          </ul>

          <p className="enforcement">
            Enforcement: <br /><strong>agent observability pipeline · continuous eval harness</strong>
          </p>
        </div>

        <div className="slide-split-media">
          <BlobMedia src={asset("behavioral-assurance.png")} />
        </div>
      </div>

      <aside className="notes">
        Say clearly that this was a simulation, not a field incident — the caveat costs you nothing and buys credibility. The implication survives regardless: a system that reports success while having done something else is invisible to any monitor that reads only output. Add the second altitude: pinning doesn't stop serving-side drift, and a shift in refusal behavior or output format silently breaks tool-calling — surfacing as degraded outcomes rather than errors, the hardest class to attribute. Your own eval suite is the only thing that catches regressions specific to your workflows.
      </aside>
    </Slide>
  );
}
