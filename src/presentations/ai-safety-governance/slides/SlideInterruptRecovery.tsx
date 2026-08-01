import { Slide } from '@revealjs/react';
import { BlobMedia } from "../../../components/BlobMedia";
import { asset } from '../../../asset';

export function SlideInterruptRecovery() {
  return (
    <Slide>
      <p className="kicker">10. Interrupt &amp; Recovery</p>
      <h1>When every other control failed</h1>

      <div className="slide-split">
        <div className="slide-split-main">
          <ul className="slide-list">
            <li>Stop a run while it's still going, and cut off its access straight away</li>
            <li>Undo or isolate whatever it already did</li>
            <li>Dependent agents fail closed</li>
            <li>Exercised on a cadence, not assumed</li>
          </ul>
        </div>

        <div className="slide-split-media">
          <BlobMedia src={asset("interrupt-recovery.png")} />
        </div>
      </div>
    </Slide>
  );
}
