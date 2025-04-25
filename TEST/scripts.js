document.addEventListener('DOMContentLoaded', () => {
    // Søkefunksjonalitet
    const searchInput = document.querySelector('.search input');
    searchInput.addEventListener('keypress', (event) => {
      if (event.key === 'Enter') {
        const query = searchInput.value.trim();
        if (query) {
          console.log("Søker etter: " + query);
          // Implementer søkefunksjonalitet her
        }
      }
    });
  
    // Like knapp funksjonalitet
    const likeButtons = document.querySelectorAll('.like-btn');
    likeButtons.forEach(btn => {
      btn.addEventListener('click', function() {
        const likeCountSpan = this.nextElementSibling;
        let count = parseInt(likeCountSpan.textContent) || 0;
        count++;
        likeCountSpan.textContent = count + ' likes';
      });
    });
  
    // Nytt innlegg funksjonalitet
    const submitPostButton = document.getElementById('submit-post');
    submitPostButton.addEventListener('click', () => {
      const textarea = document.querySelector('.create-post textarea');
      const fileInput = document.querySelector('.create-post input[type="file"]');
      const postText = textarea.value.trim();
      const imageFile = fileInput.files[0];
  
      if (postText || imageFile) {
        console.log("Nytt innlegg:", postText, imageFile);
        // Her kan du implementere funksjonalitet for å legge til det nye innlegget i feeden eller sende til server
        
        // Eksempel: Tilbakestill input etter posting
        textarea.value = "";
        fileInput.value = "";
      } else {
        alert("Skriv noe eller legg til et bilde for å poste.");
      }
    });
  });
  