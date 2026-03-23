import React, { useState, useMemo, useEffect } from "react";
import "./BusinessCards.css";
import { CompanyModal } from "./CompanyModal";

const ALL_CATEGORY = "Wszystkie";

// Twój Web App URL
const GS_URL =
  "https://script.google.com/macros/s/AKfycbxywOvgrX6OfvNme5FuXf6vKLPXmhhZGN7zioXUo1L3p0byBRfYWOO3VM_GDrPAzZj3Cg/exec";

// Bezpieczne parsowanie JSON
function safeJSON(value) {
  try {
    if (!value || value.trim() === "") return [];
    return JSON.parse(value);
  } catch (e) {
    console.warn("Błędny JSON w arkuszu:", value);
    return [];
  }
}

export function BusinessCardsGallery() {
  const [cards, setCards] = useState([]);
  const [details, setDetails] = useState({});
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState(ALL_CATEGORY);
  const [selectedId, setSelectedId] = useState(null);

  // ============================================================
  // 1) Pobieranie danych przez fetch (działa dzięki CORS w Apps Script)
  // ============================================================
  useEffect(() => {
    console.log("BusinessCardsGallery mounted");
  
    const callbackName = "gsCallback_" + Date.now();
  
    window[callbackName] = (data) => {
      console.log("DANE Z JSONP:", data);
  
      const parsedCards = data.map((item) => ({
        id: Number(item.id),
        name: (item.name || "").trim(),
        category: item.category || "",
        logo: item.logo || "",
        banner: item.banner || "",
      }));
  
      const parsedDetails = {};
      data.forEach((item) => {
        parsedDetails[item.id] = {
          email: item.email || "",
          phone: item.phone || "",
          website: item.website || "",
          description: item.descriptionHTML || "",
          facebook: item.facebook || "",
          x: item.x || "",
          linkedin: item.linkedin || "",
          youtube: item.youtube || "",
          instagram: item.instagram || "",
          video: (item.video || "").trim(),
          gallery: safeJSON(item.galleryJSON),
          files: safeJSON(item.filesJSON),
          tags: item.tags ? item.tags.split(",") : [],
        };
      });
  
      setCards(parsedCards);
      setDetails(parsedDetails);
    };
  
    const script = document.createElement("script");
    script.src =
      "https://script.google.com/macros/s/AKfycbxywOvgrX6OfvNme5FuXf6vKLPXmhhZGN7zioXUo1L3p0byBRfYWOO3VM_GDrPAzZj3Cg/exec?callback=" +
      callbackName;
  
    document.body.appendChild(script);
  
    return () => {
      delete window[callbackName];
      script.remove();
    };
  }, []);
  
  

  // ============================================================
  // 2) Kategorie
  // ============================================================
  const categories = useMemo(() => {
    const unique = Array.from(new Set(cards.map((c) => c.category)));
    return [ALL_CATEGORY, ...unique];
  }, [cards]);

  // ============================================================
  // 3) Filtrowanie kart
  // ============================================================
  const filteredCards = useMemo(() => {
    return cards.filter((card) => {
      const matchesSearch = card.name
        .toLowerCase()
        .includes(search.toLowerCase().trim());
      const matchesCategory =
        category === ALL_CATEGORY || card.category === category;
      return matchesSearch && matchesCategory;
    });
  }, [search, category, cards]);

  return (
    <>
      <section className="cards-section">
        <div className="cards-header">
          <input
            type="text"
            className="cards-search"
            placeholder="Szukaj wizytówki..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <div className="cards-filters">
            {categories.map((cat) => (
              <button
                key={cat}
                className={
                  "filter-btn" + (cat === category ? " filter-btn--active" : "")
                }
                onClick={() => setCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="cards-grid">
          {filteredCards.map((card) => (
            <div
              key={card.id}
              className="card"
              onClick={() => setSelectedId(card.id)}
            >
              <div
                className="card-banner"
                style={{ backgroundImage: `url(${card.banner})` }}
              ></div>

              <div className="card-content">
                <img src={card.logo} alt={card.name} className="card-logo" />

                <div className="card-info">
                  <h3 className="card-title">{card.name}</h3>
                  <p className="card-category">{card.category}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {selectedId && (
        <CompanyModal
          cards={cards}
          details={details}
          selectedId={selectedId}
          setSelectedId={setSelectedId}
          onClose={() => setSelectedId(null)}
        />
      )}
    </>
  );
}
