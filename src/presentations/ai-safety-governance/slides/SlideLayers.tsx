import { Slide } from '@revealjs/react';
import { SlideBlob } from "../../../components/SlideBlob";

export function SlideLayers() {
  return (
    <Slide>
      <SlideBlob seed="layers" />

      <p className="kicker">Layers of Control</p>

      <div className="layers">
        <div className="layer-col">
          <h2>Trigger</h2>
          <ul className="layer-controls">
            <li>Ingress Trust Control</li>
            <li>Operator Trust Calibration</li>
            <li>Registry &amp; Ownership</li>
          </ul>
        </div>

        <div className="layer-col">
          <h2>Agent</h2>
          <ul className="layer-controls">
            <li>Identity &amp; Entitlements</li>
            <li>Capability Confinement</li>
            <li>Action Authorization</li>
            <li>Egress Control</li>
            <li>Execution Traceability</li>
            <li>Behavioral Assurance</li>
            <li>Interrupt &amp; Recovery</li>
            <li>Supply Chain Integrity</li>
          </ul>
        </div>

        <div className="layer-col">
          <h2>Model</h2>
          <ul className="layer-controls">
            <li>Provider Governance</li>
          </ul>
        </div>
      </div>
    </Slide>
  );
}
