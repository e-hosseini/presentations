import { Slide } from '@revealjs/react';
import { SlideBlob } from "../../../components/SlideBlob";

export function SlideLayer2Divider() {
  return (
    <Slide className="divider">
      <SlideBlob seed="layer2-divider" variant="dark" corner="top-left" />

      <p className="kicker">Layer 2</p>
      <h1>Agent</h1>
      <p className="statement">Execution boundary</p>
      <p className="subtitle">What the run can actually do, and the layer you actually control</p>
    </Slide>
  );
}
