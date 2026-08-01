import { Slide } from '@revealjs/react';
import { SlideBlob } from '../../../components/SlideBlob';

export function SlideSafetyGovernance() {
  return (
    <Slide>
      <SlideBlob seed="safety-governance" variant="light" corner="bottom-right" />

      <div className="sg-stack">
        <div className="sg-card">
          <span className="sg-pill">Governance</span>
          <h2>Can we constrain and investigate it?</h2>
          <p>Authority, enforcement, traceability, accountability, and operational ownership.</p>
          <p className="sg-focus">
            Focus: <strong>the execution environment</strong>
          </p>
        </div>

        <div className="sg-card">
          <span className="sg-pill">Safety</span>
          <h2>Does the agent do the right thing?</h2>
          <p>Reliability, robustness, policy adherence, and resistance to manipulation.</p>
          <p className="sg-focus">
            Focus: <strong>model and application behavior</strong>
          </p>
        </div>
      </div>
    </Slide>
  );
}
