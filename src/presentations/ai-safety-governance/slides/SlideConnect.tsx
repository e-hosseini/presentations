import { Slide } from '@revealjs/react';
import { SlideBlob } from '../../../components/SlideBlob';
import { asset } from '../../../asset';

export function SlideConnect() {
  return (
    <Slide className="divider">
      <SlideBlob seed="connect" variant="dark" corner="top-left" />

      <div className="connect">
        <div className="connect-copy">
          <p className="kicker">Connect</p>
          <h1>Connect on LinkedIn</h1>
          <a href="https://www.linkedin.com/in/sehosseini/" target="_blank" rel="noreferrer">
            https://www.linkedin.com/in/sehosseini/
          </a>
        </div>

        <div className="connect-qr">
          <img src={asset("linkedin-qr.png")} alt="LinkedIn QR code" />
        </div>
      </div>
    </Slide>
  );
}
