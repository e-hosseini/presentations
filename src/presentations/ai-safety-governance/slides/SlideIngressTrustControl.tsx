import { Slide } from '@revealjs/react';
import { BlobMedia } from "../../../components/BlobMedia";
import { asset } from '../../../asset';

export function SlideIngressTrustControl() {
  return (
    <Slide>
      <p className="kicker">1. Ingress Trust Control</p>
      <h1>Classify the origin: Mark content as data</h1>

      <div className="slide-split">
        <div className="slide-split-main">
          <ul className="slide-list">
            <li>Tag every invocation: internal user / service / external content / upstream agent</li>
            <li>Tag propagates through the run and gates tool access</li>
            <li>Allowlist what may populate context, at invocation and mid-run retrieval</li>
          </ul>

          <p className="enforcement">
            Enforcement: <br /><strong>ingress middleware · retrieval layer · tool-call interceptor</strong>
          </p>

          <div className="callout coral">
            <b>EchoLeak</b>: One crafted email. OneDrive, SharePoint, Teams exfiltrated.
          </div>
        </div>

        <div className="slide-split-media">
          <BlobMedia src={asset("ingress-trust-control.png")} />
        </div>
      </div>

      <aside className="notes">
        Inside the context window, a system prompt and a hostile email are the same thing:
        tokens with equal claim to authority.
        The model will not fix this and prompt engineering will not fix this —
        it has to live in infrastructure.
        Note why invocation and retrieval are one control:
        in a loop, every tool result re-enters the context,
        so mid-run retrieval is ingress.
        Unit 42 found injection in the wild using zero-sized fonts and off-screen text —
        invisible to a human reviewer, perfectly legible to the model.
      </aside>
    </Slide>
  );
}
