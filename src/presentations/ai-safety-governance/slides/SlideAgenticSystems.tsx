import { Fragment, Slide } from '@revealjs/react';
import { SlideBlob } from "../../../components/SlideBlob";
import { asset } from '../../../asset';

export function SlideAgenticSystems() {
  return (
    <Slide>
      <SlideBlob seed="agentic-systems" />

      <p className="kicker">Agentic Systems</p>

      <div className="agent-system">
        <div className="agent-system-layer">
          <img src={asset("agent-system-0.png")} alt="" />
        </div>
        <Fragment as="div" className="agent-system-layer">
          <img src={asset("agent-system-1.png")} alt="" />
        </Fragment>
        <Fragment as="div" className="agent-system-layer">
          <img src={asset("agent-system-2.png")} alt="" />
        </Fragment>
      </div>
    </Slide>
  );
}
