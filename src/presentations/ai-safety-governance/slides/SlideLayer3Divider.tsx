import { Slide } from '@revealjs/react';
import { SlideBlob } from "../../../components/SlideBlob";

export function SlideLayer3Divider() {
  return (
    <Slide className="divider">
      <SlideBlob seed="layer3-divider" variant="dark" corner="bottom-left" />

      <p className="kicker">Layer 3</p>
      <h1>Model</h1>
      <p className="statement">Provider boundary</p>
      <p className="subtitle">What you don't control</p>
    </Slide>
  );
}
