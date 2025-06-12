import React, { useState, useEffect, useRef } from "react";
import axios from "axios";
import "../assets/CSS/post.css"; 
import Post from "../components/Post"; 

function Feed() { 
  const [posts, setPosts] = useState([]); // State for posts
  const [caption, setCaption] = useState(""); // State for post caption
  const [imageFile, setImageFile] = useState(null); // State for image file
  const fileInputRef = useRef(null); // For å nullstille fil-input etter opplasting

  const storedUser = localStorage.getItem("loggedInUser"); // Hent innlogget bruker fra localStorage
  const userId = storedUser ? JSON.parse(storedUser).id : null; 

  useEffect(() => { // Hent posts når komponenten lastes
    if (!userId) return; // Hvis ingen bruker er logget inn, gjør ingenting (skal ikke kunne skje)
    fetchPosts();
  }, []);

  const fetchPosts = async () => { // Funksjon for å hente posts fra serveren
    try {
      const response = await axios.get("http://localhost:8080/posts/details"); // Endepunkt for å hente alle posts
      setPosts(response.data);  // Oppdater posts state med data fra serveren
    } catch (error) {
      console.error("Error fetching posts:", error);
    }
  };

  const handlePostSubmit = async () => { // Funksjon for å håndtere innsending av nytt post
    if (!caption.trim() && !imageFile) return; // Hvis caption og bilde er tomt, ikke gjør noe

          const MAX_FILE_SIZE = 5; //Setter max størrelse på bildet i frontend sånn at det også funker på windows

          if (imageFile && imageFile.size > MAX_FILE_SIZE * 1024 * 1024) { // Hvis det er et bilde som skal lastes opp og det ikke er for stort
          alert(`File is too big! Max size is ${MAX_FILE_SIZE}MB`);
          return; //Ikke gjør noe om bildet er for stort
        }

    try {
      let imageId = null; // Initialiser imageId som null

        const formData = new FormData(); // Opprett FormData for bildeopplasting
        formData.append("file", imageFile); // Legg til bildet i FormData

        // Send POST-forespørsel for å laste opp bildet
        // Bruker userId for å knytte bildet til riktig bruker
        const imageUploadRes = await axios.post(`http://localhost:8080/images/upload?profileId=${userId}`, formData, {
          headers: { "Content-Type": "multipart/form-data" },
        });
        // Hvis opplasting er vellykket, hent imageId fra responsen
        imageId = imageUploadRes.data.id;
      

      // Send POST-forespørsel for å opprette et nytt post
      // Inkluderer caption, dato, userId og imageId (hvis bilde ble lastet opp)
      await axios.post("http://localhost:8080/posts", {
        caption: caption.trim(),
        date: new Date().toISOString(),
        userId: userId,
        imageId: imageId,
      });

      

      // Nullstill caption og imageFile etter vellykket opplasting
      setCaption("");
      setImageFile(null);
      if (fileInputRef.current) {
        fileInputRef.current.value = null;

        
      }
      
      // Hent oppdaterte poster etter opplastingen
      fetchPosts();
    } catch (err) {
  // Håndter feil ved opplasting av post
  // Logg feilen og vis en alert til brukeren
  console.error("Uploading error:", err);

  if (err.response && err.response.status === 413) {
    alert("File too big, must be under 5MB ");
  } else {
    if (err.response && err.response.status === 400){
      alert("Caption must be under 300 characters.");
    }
    else{
    alert("Something went wrong during the upload. Please try again later.");
    }
  }
}

  };

  // Render komponenten i Feed
  // Inkluderer en boks for å lage nye innlegg
  // Viser også listen over posts ved å bruke Post-komponenten
  return (
    <div className="feed-container">
      <div className="create-post">
        <h3>Post something here</h3>
        <textarea
          placeholder="Post a Zing..."
          value={caption}
          onChange={(e) => setCaption(e.target.value)}
        />
<div className="post-actions">
  <div style={{ display: 'inline-flex', alignItems: 'center' }}>
    <input
      type="file"
      accept="image/*"
      onChange={(e) => setImageFile(e.target.files[0])}
      ref={fileInputRef}
    />
  </div>

  <button className="post-btn" onClick={handlePostSubmit}>
    Post
  </button>

</div>
      </div>
      <Post posts={posts} fetchPosts={fetchPosts} />
    </div>
  );
}

export default Feed;