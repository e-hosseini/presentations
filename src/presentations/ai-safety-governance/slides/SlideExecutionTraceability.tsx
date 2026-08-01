import { Slide } from '@revealjs/react';
import { BlobMedia } from "../../../components/BlobMedia";
import { asset } from '../../../asset';

export function SlideExecutionTraceability() {
  return (
    <Slide>
      <p className="kicker">8. Execution Traceability</p>
      <h1>Log the actions, not the answer.</h1>

      <div className="slide-split">
        <div className="slide-split-main">
          <ul className="slide-list">
            <li>Per run: trigger + provenance tag, context, every tool call with args and results</li>
            <li>Approval and denial events, decision branches</li>
            <li>Model, version, and parameters joined by run ID</li>
          </ul>

          <p className="enforcement">
            Enforcement: <br /><strong>harness instrumentation · Observability layer · tracing</strong>
          </p>

          <div className="callout">
            <b>EU AI Act:</b> ≥6 months log retention for high-risk deployers. Enforceable August 2026.
          </div>
        </div>

        <div className="slide-split-media">
          <BlobMedia src={asset("execution-traceability.png")} />
        </div>
      </div>

      <aside className="notes">
        Output logging is useless here because the harm is in the actions. Without the full chain you can see something went wrong but not where the run diverged or whether other runs are affected. Attribution matters for blast radius too — if a model version is later found to have a failure mode, this tells you which historical runs are implicated. Reality check: mean monitoring coverage across production agents sits near half.
      </aside>
    </Slide>
  );
}
