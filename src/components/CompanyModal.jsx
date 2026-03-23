import React, { useState } from "react";
import "./CompanyModal.css";
import { GalleryModal } from "./GalleryModal";

export function CompanyModal({
  cards,
  details,
  selectedId,
  setSelectedId,
  onClose
}) {
  const card = cards.find(c => c.id === selectedId);
  const info = details[selectedId];

  const [galleryOpen, setGalleryOpen] = useState(false);
  const [galleryIndex, setGalleryIndex] = useState(0);

  const goNext = () => {
    const index = cards.findIndex(c => c.id === selectedId);
    const next = (index + 1) % cards.length;
    setSelectedId(cards[next].id);
  };

  const goPrev = () => {
    const index = cards.findIndex(c => c.id === selectedId);
    const prev = (index - 1 + cards.length) % cards.length;
    setSelectedId(cards[prev].id);
  };

  return (
    <>
      {/* === OVERLAY + MODAL === */}
      <div className="modal-overlay" onClick={onClose}>
        
        {/* X poza modalem */}
        <button className="modal-close" onClick={onClose}>✕</button>

        {/* Strzałki */}
        <div className="modal-arrows" onClick={(e) => e.stopPropagation()}>
          <button className="modal-arrow" onClick={goPrev}>‹</button>
          <button className="modal-arrow" onClick={goNext}>›</button>
        </div>

        <div className="modal-window" onClick={e => e.stopPropagation()}>
          
          {/* Baner */}
          <div
            className="modal-banner"
            style={{ backgroundImage: `url(${card.banner})` }}
          ></div>

          <div className="modal-content">

            {/* Logo + dane */}
            <div className="modal-header-row">
              <img src={card.logo} alt={card.name} className="modal-logo" />

              <div className="modal-header-info">
                <h2 className="modal-title">{card.name}</h2>
                <p className="modal-category">{card.category}</p>

                <div className="modal-contact">
                  <p>Email: {info.email}</p>
                  <p>Telefon: {info.phone}</p>
                  <p>
                    Strona:{" "}
                    <a href={info.website} target="_blank" rel="noopener noreferrer">
                      {info.website}
                    </a>
                  </p>

                  {/* Social media */}
                  <div className="modal-socials">

                    {info.facebook && (
                      <a href={info.facebook} target="_blank" rel="noopener noreferrer" className="social-icon">
                        <img src="/icons/facebook.svg" alt="Facebook" />
                      </a>
                    )}

                    {info.x && (
                      <a href={info.x} target="_blank" rel="noopener noreferrer" className="social-icon">
                        <img src="/icons/x.svg" alt="X" />
                      </a>
                    )}

                    {info.linkedin && (
                      <a href={info.linkedin} target="_blank" rel="noopener noreferrer" className="social-icon">
                        <img src="/icons/linkedin.svg" alt="LinkedIn" />
                      </a>
                    )}

                    {info.youtube && (
                      <a href={info.youtube} target="_blank" rel="noopener noreferrer" className="social-icon">
                        <img src="/icons/youtube.svg" alt="YouTube" />
                      </a>
                    )}

                    {info.instagram && (
                      <a href={info.instagram} target="_blank" rel="noopener noreferrer" className="social-icon">
                        <img src="/icons/instagram.svg" alt="Instagram" />
                      </a>
                    )}

                  </div>
                </div>
              </div>
            </div>

            {/* Opis */}
            <div className="modal-section">
              <h3>Opis</h3>
              <div
                className="modal-description"
                dangerouslySetInnerHTML={{ __html: info.description }}
              />
            </div>

            {/* Film promocyjny */}
            {info.video && (
              <div className="modal-section">
                <h3>Film promocyjny</h3>
                <div className="modal-video-wrapper">
                  <iframe
                    src={info.video}
                    title="Film promocyjny"
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  ></iframe>
                </div>
              </div>
            )}

            {/* Galeria */}
            {info.gallery && info.gallery.length > 0 && (
              <div className="modal-section">
                <h3>Galeria</h3>

                <div className="modal-gallery">
                  {info.gallery.slice(0, 4).map((img, i) => (
                    <img
                      key={i}
                      src={img}
                      alt={`Galeria ${i}`}
                      className="modal-gallery-img"
                      onClick={() => {
                        setGalleryIndex(i);
                        setGalleryOpen(true);
                      }}
                    />
                  ))}
                </div>

                {info.gallery.length > 4 && (
                  <button
                    className="modal-gallery-more"
                    onClick={() => {
                      setGalleryIndex(0);      // start od pierwszego zdjęcia
                      setGalleryOpen(true);    // otwórz modal galerii
                    }}
                  >
                    Zobacz wszystkie zdjęcia ({info.gallery.length})
                  </button>
                )}
              </div>
            )}

            {/* Dodatkowe informacje */}
            {info.files && info.files.length > 0 && (
              <div className="modal-section">
                <h3>Dodatkowe informacje</h3>

                <div className="modal-files">
                  {info.files.map((file, i) => (
                    <a
                      key={i}
                      href={file.url}
                      download
                      className="modal-file-item"
                    >
                      <img
                        src="/icons/download.svg"
                        alt="Pobierz"
                        className="modal-file-icon"
                      />
                      {file.name}
                    </a>
                  ))}
                </div>
              </div>
            )}

          </div>
        </div>

      </div>

      {/* === PASEK MINIATUR — POZA OVERLAY === */}
      <div className="modal-thumbs">
        {cards.map(c => (
          <img
            key={c.id}
            src={c.logo}
            className={
              "modal-thumb" + (c.id === selectedId ? " modal-thumb--active" : "")
            }
            onClick={() => setSelectedId(c.id)}
          />
        ))}
      </div>

      {/* === MODAL GALERII — NA SAMYM KOŃCU === */}
      {galleryOpen && info.gallery && (
        <GalleryModal
          images={info.gallery}
          index={galleryIndex}
          onClose={() => setGalleryOpen(false)}
          setIndex={setGalleryIndex}
        />
      )}
    </>
  );
}
