import React, { useState } from "react";
import "./uploads.css";

function Uploads() {
  const [content, setContent] = useState([]);
  const [text, setText] = useState(""); // Holder på tekstinput
  const [showTextBox, setShowTextBox] = useState(false); // Viser/skjuler tekstfelt
  const [published, setPublished] = useState(false); // Publisert-status

  // Åpner filvelger for å laste opp et bilde fra PC-en
  const addImage = () => {
    const input = document.createElement("input");
    input.type = "file";
    input.accept = "image/*";
    input.onchange = (event) => {
      const file = event.target.files[0];
      if (file) {
        const imageUrl = URL.createObjectURL(file);
        setContent((prevContent) => [
          ...prevContent,
          <img
            key={`img-${prevContent.length}`}
            src={imageUrl}
            alt="User Uploaded"
            style={{ marginBottom: "10px", maxWidth: "100%", height: "auto", cursor: "pointer" }}
          />,
        ]);
      }
    };
    input.click();
  };

  // Viser input-feltet for tekst
  const addText = () => {
    setShowTextBox(true);
  };

  // Oppdaterer tekstinput
  const handleTextChange = (event) => {
    setText(event.target.value);
  };

  // Når "Upload" trykkes, sjekk om det er tekst eller bilder
  const upload = () => {
    if (text.trim() !== "" || content.length > 0) {
      setPublished(true); // Sett status til publisert
    } else {
      alert("Legg til tekst eller bilde før du kan publisere!");
    }
  };

  return (
    <div id = "upload" style={{ padding: "20px" }}>
      <h1>Upload</h1>

      {/* Knappene for å legge til bilde eller tekst */}
      <div id="buttons" style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
        <button onClick={addImage}>Add Image</button>
        <div id="extra-buttons" style={{ marginTop: "20px" }}>
          <button onClick={addText}>Add Text</button>
          <button onClick={upload}>Upload</button>
        </div>
      </div>

      {/* Tekstboks vises kun hvis "Add Text" er trykket */}
      {showTextBox && (
        <textarea
          placeholder="Write something..."
          value={text}
          onChange={handleTextChange}
          style={{ width: "100%", height: "100px", marginTop: "10px", padding: "10px", fontSize: "16px" }}
        />
      )}

      {/* Dynamisk innhold (bilder og tekst) */}
      <div id="content" style={{ marginTop: "20px" }}>
        {content}
      </div>

      {/* Vis "Published" hvis kriteriene er møtt */}
      {published && <h2 style={{ color: "green", marginTop: "20px" }}>Published</h2>}
    </div>
  );
}

export default Uploads;
