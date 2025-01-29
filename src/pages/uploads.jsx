import React, { useState } from "react";

function Uploads() {
  const [content, setContent] = useState([]);

  const addImage = () => {
    setContent((prevContent) => [
      ...prevContent,
      <img
        key={`img-${prevContent.length}`}
        src="https://via.placeholder.com/150"
        alt="Placeholder Image"
        style={{ marginBottom: "10px" }}
      />,
    ]);
  };

  const addText = () => {
    setContent((prevContent) => [
      ...prevContent,
      <p key={`text-${prevContent.length}`}>
        This is a new text paragraph.
      </p>,
    ]);
  };

  const upload = () => {
    alert("Upload button clicked!");
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Upload</h1>

      {/* "Add Image"-knappen */}
      <div id="buttons" style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
        <button onClick={addImage}>Add Image</button>
        <div id="extra-buttons" style={{ marginTop: "20px" }}>
          <button onClick={addText}>Add Text</button>
          <button onClick={upload}>Upload</button>
        </div>
      </div>

      {/* Dynamisk innhold */}
      <div id="content" style={{ marginTop: "20px" }}>
        {content}
      </div>
    </div>
  );
}

export default Uploads;
