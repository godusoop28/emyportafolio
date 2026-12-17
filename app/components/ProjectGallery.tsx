"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

export type ProjectImage = { src: string; alt: string };

export default function ProjectGallery({
  images,
  accentColor,
  title,
}: {
  images: ProjectImage[];
  accentColor: string;
  title: string;
}) {
  const [index, setIndex] = useState(0);
  const [open, setOpen] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const current = images[index];
  const many = images.length > 1;

  useEffect(() => {
    if (open) dialogRef.current?.showModal();
  }, [open]);

  const move = (step: number) =>
    setIndex((i) => (i + step + images.length) % images.length);

  return (
    <div className="gallery">
      <button
        type="button"
        className="gallery-main"
        onClick={() => setOpen(true)}
        aria-label={`Ampliar captura: ${current.alt}`}
      >
        <Image
          src={current.src}
          alt={current.alt}
          fill
          sizes="(max-width: 767px) 92vw, 560px"
          style={{ objectFit: "cover", objectPosition: "top" }}
        />
      </button>

      {many && (
        <div className="gallery-thumbs">
          {images.map((image, i) => (
            <button
              key={image.src}
              type="button"
              className="gallery-thumb"
              onClick={() => setIndex(i)}
              aria-label={`Ver ${image.alt}`}
              aria-pressed={i === index}
              style={{ borderColor: i === index ? accentColor : undefined }}
            >
              <Image src={image.src} alt="" fill sizes="120px" style={{ objectFit: "cover", objectPosition: "top" }} />
            </button>
          ))}
        </div>
      )}

      {open && (
        <dialog
          ref={dialogRef}
          className="gallery-dialog"
          aria-label={`Capturas de ${title}`}
          onClose={() => setOpen(false)}
          onClick={(e) => {
            if (e.target === e.currentTarget) e.currentTarget.close();
          }}
          onKeyDown={(e) => {
            if (many && e.key === "ArrowRight") move(1);
            if (many && e.key === "ArrowLeft") move(-1);
          }}
        >
          <div className="gallery-dialog-image">
            <Image src={current.src} alt={current.alt} fill sizes="95vw" style={{ objectFit: "contain" }} />
          </div>
          <div className="gallery-dialog-bar">
            {many && (
              <button type="button" onClick={() => move(-1)} aria-label="Captura anterior">←</button>
            )}
            <span>{current.alt}</span>
            {many && (
              <button type="button" onClick={() => move(1)} aria-label="Captura siguiente">→</button>
            )}
            <button type="button" onClick={() => dialogRef.current?.close()}>Cerrar</button>
          </div>
        </dialog>
      )}
    </div>
  );
}
