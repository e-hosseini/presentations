import { Slide } from '@revealjs/react';
import { SlideBlob } from "../../../components/SlideBlob";

export function SlideLayer1Divider() {
  return (
    <Slide className="divider">
      <SlideBlob seed="layer1-divider" variant="dark" corner="bottom-right" />

      <p className="kicker">Layer 1</p>
      <h1>Trigger</h1>
      <p className="statement">Invocation boundary</p>
      <p className="subtitle">What starts and feeds an agent run</p>

      <aside className="notes">
        Set up the three-layer frame: trigger, harness, model. This deck is about governing agents you consume, not ones you build.
      </aside>
    </Slide>
  );
}
