import { Slide } from "@revealjs/react";
import { BlobMedia } from "../../../components/BlobMedia";
import { asset } from '../../../asset';

export function SlideOperatorTrustCalibration() {
  return (
    <Slide>
      <p className="kicker">2. Operator Trust Calibration</p>
      <h1>Calibrate operator trust</h1>

      <div className="slide-split">
        <div className="slide-split-media">
          <BlobMedia src={asset("operator-trust-calibration.png")} />
        </div>
        <div className="slide-split-main">
          <ul className="slide-list">
            <li>Operators trained on the specific agents they run</li>
            <li>
              Defined thresholds for when output must be independently verified
            </li>
            <li>
            Interfaces that show where an answer came from and how sure it is
            </li>
          </ul>

          <p className="enforcement">
            Enforcement: <br />
            <strong>
              operator training on the specific agent · named verification thresholds · access gated on completed training
            </strong>
          </p>

          <div className="callout">
            OWASP names human-agent trust exploitation (ASI09) as its own risk category.
          </div>
        </div>
      </div>

      <aside className="notes">
        Automation bias is decades old and well measured: the more reliable a system looks, 
        the less it gets checked. 

      </aside>
    </Slide>
  );
}
