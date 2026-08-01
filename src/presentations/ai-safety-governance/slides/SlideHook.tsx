import { Slide } from '@revealjs/react';
import { SlideBlob } from "../../../components/SlideBlob";

export function SlideHook() {
  return (
    <Slide className="hook">
      <SlideBlob seed="hook" />

      <div className="hook-content">
        <p className="hook-text">
          <span className="stat">88%</span> of organizations reported a confirmed or suspected AI agent security incident in the past year, while <span className="stat">82%</span> of executives still felt confident their existing policies protected them.
        </p>
        <p className="hook-source">Gravitee, State of AI Agent Security 2026</p>
      </div>

      <aside className="notes">
        Let the numbers sit before speaking. 
        The point isn't that security is bad — it's that confidence and exposure moved independently. 
        Every framework people are currently holding up as reassurance was written for a different kind of system.
      </aside>
    </Slide>
  );
}
