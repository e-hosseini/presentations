import { Slide } from '@revealjs/react';
import { SlideBlob } from '../../../components/SlideBlob';

export function SlideClose() {
  return (
    <Slide>
      <SlideBlob seed="sources" variant="light" corner="bottom-left" />

      <p className="kicker">Closing</p>
      <h1>Further reading</h1>

      <div className="sources">
        <div className="sources-block">
          <h3>Sources</h3>
          <ul>
            <li>OWASP Top 10 for Agentic Applications (Dec 2025)</li>
            <li>EU AI Act - core obligations enforceable 2 August 2026</li>
            <li>Singapore IMDA Model AI Governance Framework for Agentic AI (Jan 2026)</li>
            <li>NIST AI Risk Management Framework · CAISI AI Agent Standards Initiative (Feb 2026)</li>
            <li>ISO/IEC 42001 - AI management systems</li>
            <li>MITRE ATLAS - adversarial technique catalogue</li>
          </ul>
        </div>


        <div className="sources-block">
          <h3>Graphics</h3>
          <p>
            <a href="https://www.streamlinehq.com/illustrations/milano" target="_blank" rel="noreferrer">
             StreamlineHQ
            </a>
          </p>
        </div>
      </div>
    </Slide>
  );
}
