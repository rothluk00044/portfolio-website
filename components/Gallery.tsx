'use client';
import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';

type Picture = { src: string; alt: string };
export default function Gallery({ images, title }: { images: Picture[]; title: string }) {
  const [index, setIndex] = useState(0);
  const [open, setOpen] = useState(false);
  const start = useRef<number | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const move = (direction: number) => setIndex(current => (current + direction + images.length) % images.length);
  useEffect(() => { if (open) dialog.current?.showModal(); else if (dialog.current?.open) dialog.current.close(); }, [open]);
  return <div className="gallery" onKeyDown={event => { if (event.key === 'ArrowRight') move(1); if (event.key === 'ArrowLeft') move(-1); }} onTouchStart={event => { start.current = event.touches[0].clientX; }} onTouchEnd={event => { if (start.current !== null) { const delta = event.changedTouches[0].clientX - start.current; if (Math.abs(delta) > 50) move(delta < 0 ? 1 : -1); start.current = null; } }}>
    <button className="gallery-image" onClick={() => setOpen(true)} aria-label={`Enlarge ${images[index].alt}`}><Image src={images[index].src} alt={images[index].alt} width={1440} height={900} sizes="(max-width: 800px) 100vw, 65vw" /></button>
    <div className="gallery-controls"><span>{title} <span className="muted"> / {String(index + 1).padStart(2, '0')} — {String(images.length).padStart(2, '0')}</span></span><div><button onClick={() => move(-1)} aria-label={`Previous ${title} image`}>←</button><button onClick={() => move(1)} aria-label={`Next ${title} image`}>→</button></div></div>
    <dialog ref={dialog} onClose={() => setOpen(false)} aria-label={`${title} screenshot`}><button className="close" onClick={() => setOpen(false)} aria-label="Close enlarged screenshot">×</button><div className="dialog-image"><Image src={images[index].src} alt={images[index].alt} width={1440} height={1800} sizes="95vw" /></div><div className="dialog-controls"><button onClick={() => move(-1)}>← Previous</button><span>{index + 1} / {images.length}</span><button onClick={() => move(1)}>Next →</button></div></dialog>
  </div>;
}
