import { useEffect, useRef, useState } from 'react';

const photos = [
  { src: '/images/1.jpeg', alt: 'Un recuerdo de la infancia, con mariposas en el pelo' },
  { src: '/images/2.jpeg', alt: 'Un paseo de pequeña, con anteojos de sol' },
  { src: '/images/3.jpeg', alt: 'Un recuerdo de pequeña, sonriendo con botas de lluvia' },
  { src: '/images/4.jpeg', alt: 'Un momento especial, con vestido negro' },
  { src: '/images/5.jpeg', alt: 'Un recuerdo al aire libre' },
];

const autoplayDelay = 4500;

function moveSlide(viewport, index, direction) {
  const next = index + direction;
  const wraps = next < 0 || next >= photos.length;
  viewport.scrollTo({
    left: ((next + photos.length) % photos.length) * viewport.clientWidth,
    behavior: wraps ? 'instant' : 'auto',
  });
}

export default function Gallery() {
  const [active, setActive] = useState(0);
  const [reducedMotion] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const [hovered, setHovered] = useState(false);
  const [visible, setVisible] = useState(false);
  const [selected, setSelected] = useState(null);
  const viewport = useRef(null);
  const dialog = useRef(null);
  const photo = selected === null ? null : photos[selected];
  const playing = visible && !reducedMotion && !hovered && selected === null;

  useEffect(() => {
    const threshold = 0.25;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.intersectionRatio >= threshold), { threshold });
    observer.observe(viewport.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!playing) return;
    const timer = setTimeout(() => moveSlide(viewport.current, active, 1), autoplayDelay);
    return () => clearTimeout(timer);
  }, [active, playing]);

  useEffect(() => {
    if (selected !== null && !dialog.current.open) dialog.current.showModal();
    else if (selected === null && dialog.current.open) dialog.current.close();
  }, [selected]);

  function navigate(direction) {
    setSelected(index => (index + direction + photos.length) % photos.length);
  }

  return (
    <div className="gallery-block">
      <div className="photo-carousel" role="region" aria-label="Galería de recuerdos">
        <div className="photo-gallery" ref={viewport}
          onPointerEnter={event => { if (event.pointerType === 'mouse') setHovered(true); }}
          onPointerLeave={() => setHovered(false)}
          onScroll={event => {
            const { scrollLeft, clientWidth } = event.currentTarget;
            setActive(Math.min(photos.length - 1, Math.max(0, Math.round(scrollLeft / clientWidth))));
          }}>
          {photos.map((item, index) => (
            <button className="photo-gallery-item" type="button" key={item.src}
              tabIndex={active === index ? 0 : -1} aria-hidden={active !== index}
              onClick={() => setSelected(index)} aria-label={`Ampliar foto ${index + 1}: ${item.alt}`} aria-haspopup="dialog">
              <img src={item.src} alt={item.alt} loading="lazy" decoding="async" />
            </button>
          ))}
        </div>
        <div className="photo-carousel-controls">
          <button type="button" onClick={() => moveSlide(viewport.current, active, -1)} aria-label="Foto anterior">‹</button>
          <span aria-live={playing ? 'off' : 'polite'}>{active + 1} / {photos.length}</span>
          <button type="button" onClick={() => moveSlide(viewport.current, active, 1)} aria-label="Foto siguiente">›</button>
        </div>
      </div>
      <dialog ref={dialog} className="gallery-lightbox" aria-label="Foto ampliada"
        onClose={() => setSelected(null)}
        onClick={event => { if (event.target === event.currentTarget) setSelected(null); }}
        onKeyDown={event => {
          if (event.key === 'ArrowLeft') { event.preventDefault(); navigate(-1); }
          if (event.key === 'ArrowRight') { event.preventDefault(); navigate(1); }
        }}>
        <div className="gallery-lightbox-content">
          <button type="button" className="gallery-close" onClick={() => setSelected(null)} aria-label="Cerrar foto">×</button>
          {photo && <img className="gallery-full-photo" src={photo.src} alt={photo.alt} />}
          <div className="gallery-controls">
            <button type="button" onClick={() => navigate(-1)}>Anterior</button>
            <span aria-live="polite">{selected === null ? '' : `${selected + 1} / ${photos.length}`}</span>
            <button type="button" onClick={() => navigate(1)}>Siguiente</button>
          </div>
        </div>
      </dialog>
    </div>
  );
}
