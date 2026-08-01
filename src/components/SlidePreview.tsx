import { useEffect, useRef, useState, type ComponentType } from 'react';

type SlidePreviewProps = {
  Preview: ComponentType;
};

const SLIDE_WIDTH = 1280;
const SLIDE_HEIGHT = 720;

/** Renders a presentation's first slide scaled into a 16:9 thumbnail. */
export function SlidePreview({ Preview }: SlidePreviewProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const update = () => {
      setScale(el.clientWidth / SLIDE_WIDTH);
    };

    update();
    const observer = new ResizeObserver(update);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={containerRef} className="home-preview" aria-hidden="true">
      <div
        className="home-preview-frame"
        style={{
          width: SLIDE_WIDTH,
          height: SLIDE_HEIGHT,
          transform: `scale(${scale})`,
        }}
      >
        <div className="reveal">
          <div className="slides">
            <Preview />
          </div>
        </div>
      </div>
    </div>
  );
}
