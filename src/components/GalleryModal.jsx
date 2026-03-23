import React from "react";
import "./GalleryModal.css";

export function GalleryModal({ images, index, setIndex, onClose }) {
  const goNext = () => setIndex((index + 1) % images.length);
  const goPrev = () => setIndex((index - 1 + images.length) % images.length);

  return (
    <div className="gallery-overlay" onClick={onClose}>
      <div className="gallery-window" onClick={(e) => e.stopPropagation()}>

        {/* Zamknięcie */}
        <button className="gallery-close" onClick={onClose}>✕</button>

        {/* Strzałki */}
        <button className="gallery-arrow left" onClick={goPrev}>‹</button>
        <button className="gallery-arrow right" onClick={goNext}>›</button>

        {/* Zdjęcie */}
        <img src={images[index]} className="gallery-main" />

        {/* Miniatury */}
        <div className="gallery-thumbs">
          {images.map((img, i) => (
            <img
              key={i}
              src={img}
              className={
                "gallery-thumb" + (i === index ? " gallery-thumb--active" : "")
              }
              onClick={() => setIndex(i)}
            />
          ))}
        </div>

      </div>
    </div>
  );
}
