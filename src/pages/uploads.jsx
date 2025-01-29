import React from "react";

function uploads(){
    
}

<!DOCTYPE html>
<html lang="en">

<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Zing</title>
  <style>
    #buttons {
      display: flex;
      flex-direction: column;
      gap: 10px;
    }

    #extra-buttons {
      margin-top: 20px;
    }
  </style>
</head>

<body>
  <h1>Upload</h1>

  <!-- "Add Image"-knappen -->
  <div id="buttons">
    <button onclick="addImage()">Add Image</button>
    <div id="extra-buttons">
      <button onclick="addText()">Add Text</button>
      <button onclick="upload()">Upload</button>
    </div>
  </div>

  <div id="content"></div>

  <script>
    function addImage() {
      const img = document.createElement('img');
      img.src = 'https://via.placeholder.com/150';
      img.alt = 'Placeholder Image';
      document.getElementById('content').appendChild(img);
    }

    function addText() {
      const text = document.createElement('p');
      text.textContent = 'This is a new text paragraph.';
      document.getElementById('content').appendChild(text);
    }

    function upload() {
      alert('Upload button clicked!');
    }
  </script>
</body>

</html>

export default uploads;
