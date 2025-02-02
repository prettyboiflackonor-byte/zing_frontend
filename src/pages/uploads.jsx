import React, { useState } from "react";
import "./uploads.css";

function Uploads() {
  const [content, setContent] = useState([]);
  const [text, setText] = useState(""); 
  const [showTextBox, setShowTextBox] = useState(false); 
  const [published, setPublished] = useState(false); 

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
            className="uploaded-image"
          />,
        ]);
      }
    };
    input.click();
  };

  const addText = () => {
    setShowTextBox(true);
  };

  const handleTextChange = (event) => {
    setText(event.target.value);
  };

  const upload = () => {
    if (text.trim() !== "" || content.length > 0) {
      setPublished(true);
    } else {
      alert("Legg til tekst eller bilde før du kan publisere!");
    }
  };

  return (
    <div id="upload">
      <h1>Upload</h1>

      {/* Buttons */}
      <button className="add-button" onClick={addImage}>Add Image</button>
      <div id="extra-buttons">
        <button className="extra-button" onClick={addText}>Add Text</button>
        <button className="extra-button" onClick={upload}>Upload</button>
      </div>

      {/* Textarea for input */}
      {showTextBox && (
        <textarea
          className="text-input"
          placeholder="Write something..."
          value={text}
          onChange={handleTextChange}
        />
      )}

      {/* Uploaded content */}
      <div id="content">
        {content}
      </div>

      {/* Published message */}
      {published && <h2 className="published-message">Published</h2>}
    </div>
  );
}

export default Uploads;
