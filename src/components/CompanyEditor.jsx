import React, { useState } from "react";
import "./CompanyEditor.css";

export function CompanyEditor({ onSave }) {
  const [form, setForm] = useState({
    name: "",
    category: "",
    email: "",
    phone: "",
    website: "",
    description: "",
    facebook: "",
    x: "",
    linkedin: "",
    youtube: "",
    instagram: "",
    gallery: [],
    files: []
  });

  const update = (field, value) => {
    setForm(prev => ({ ...prev, [field]: value }));
  };

  // ============================================
  // 1) FUNKCJA: konwersja pliku → base64
  // ============================================
  function toBase64(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => resolve(reader.result);
      reader.onerror = reject;
    });
  }

  // ============================================
  // 2) FUNKCJA: upload do Google Drive (Apps Script)
  // ============================================
  async function uploadToDrive(file) {
    const base64 = await toBase64(file);

    const res = await fetch("https://script.google.com/macros/s/TWOJ_URL/exec", {
      method: "POST",
      body: JSON.stringify({
        fileName: file.name,
        base64: base64.split(",")[1]
      })
    });

    const data = await res.json();
    return data.url; // zwraca link do zdjęcia w Google Drive
  }

  // ============================================
  // 3) Upload zdjęć do galerii
  // ============================================
  const handleGalleryUpload = async (e) => {
    const files = Array.from(e.target.files);

    const uploaded = await Promise.all(
      files.map(async (file) => {
        const url = await uploadToDrive(file);
        return url;
      })
    );

    update("gallery", [...form.gallery, ...uploaded]);
  };

  // ============================================
  // 4) Upload plików PDF / DOC
  // ============================================
  const handleFileUpload = async (e) => {
    const files = Array.from(e.target.files);

    const uploaded = await Promise.all(
      files.map(async (file) => {
        const url = await uploadToDrive(file);
        return { name: file.name, url };
      })
    );

    update("files", [...form.files, ...uploaded]);
  };

  // ============================================
  // 5) Zapis danych (wysyłasz do arkusza)
  // ============================================
  const save = () => {
    onSave(form);
  };

  return (
    <div className="company-editor">
      <h2>Dodaj / Edytuj firmę</h2>

      <label>Nazwa</label>
      <input value={form.name} onChange={e => update("name", e.target.value)} />

      <label>Kategoria</label>
      <input value={form.category} onChange={e => update("category", e.target.value)} />

      <label>Email</label>
      <input value={form.email} onChange={e => update("email", e.target.value)} />

      <label>Telefon</label>
      <input value={form.phone} onChange={e => update("phone", e.target.value)} />

      <label>Strona WWW</label>
      <input value={form.website} onChange={e => update("website", e.target.value)} />

      <label>Opis (HTML)</label>
      <textarea
        rows={8}
        value={form.description}
        onChange={e => update("description", e.target.value)}
        placeholder="<p>Opis...</p>"
      />

      <h3>Social media</h3>

      <label>Facebook</label>
      <input value={form.facebook} onChange={e => update("facebook", e.target.value)} />

      <label>X (Twitter)</label>
      <input value={form.x} onChange={e => update("x", e.target.value)} />

      <label>LinkedIn</label>
      <input value={form.linkedin} onChange={e => update("linkedin", e.target.value)} />

      <label>YouTube</label>
      <input value={form.youtube} onChange={e => update("youtube", e.target.value)} />

      <label>Instagram</label>
      <input value={form.instagram} onChange={e => update("instagram", e.target.value)} />

      <h3>Galeria zdjęć</h3>
      <input type="file" multiple accept="image/*" onChange={handleGalleryUpload} />

      <div className="editor-gallery-preview">
        {form.gallery.map((img, i) => (
          <img key={i} src={img} alt="" />
        ))}
      </div>

      <h3>Pliki do pobrania</h3>
      <input type="file" multiple accept=".pdf,.doc,.docx" onChange={handleFileUpload} />

      <ul>
        {form.files.map((f, i) => (
          <li key={i}>{f.name}</li>
        ))}
      </ul>

      <button className="save-btn" onClick={save}>Zapisz firmę</button>
    </div>
  );
}
