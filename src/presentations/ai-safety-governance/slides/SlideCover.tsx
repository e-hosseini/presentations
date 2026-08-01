import { Slide } from '@revealjs/react';
import { SlideBlob } from "../../../components/SlideBlob";

export function SlideCover() {
  return (
    <Slide className="divider">
      <SlideBlob seed="cover" variant="dark" corner="top-right" />

      <p className="kicker">AI Agent Governance</p>
      <h1>AI Agent Governance and Safety</h1>
      <div className="accent-line"></div>
      <p className="subtitle">12 controls across trigger, harness, and model</p>

      <aside className="notes">
        Set scope in the first ten seconds: this is about consuming agents, not building them. Nobody in this room trains models. Everybody in this room is now operating them.
      </aside>
    </Slide>
  );
}
