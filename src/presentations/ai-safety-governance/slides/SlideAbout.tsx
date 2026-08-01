import { Slide } from '@revealjs/react';
import { SlideBlob } from "../../../components/SlideBlob";
import { asset } from '../../../asset';

export function SlideAbout() {
  return (
    <Slide>
      <SlideBlob seed="about" />

      <div className="about">
        <div className="about-main">
          <img className="about-photo" src={asset("ehsan-hosseini.png")} alt="Ehsan Hosseini" />
          <div className="about-copy">
            <p className="kicker">About</p>
            <h1>Ehsan Hosseini</h1>
            <p className="about-bio">
              <br /> 
              I work on AI agents access controls on Enterprise environments.
            </p>
            <div className="about-links">
              <a href="https://ehosseini.info/" target="_blank" rel="noreferrer">
                ehosseini.info
              </a>
              <a href="https://www.linkedin.com/in/sehosseini/" target="_blank" rel="noreferrer">
                linkedin.com/in/sehosseini
              </a>
            </div>
          </div>
        </div>

      </div>
    </Slide>
  );
}
