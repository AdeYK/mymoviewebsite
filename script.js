document.addEventListener("DOMContentLoaded", () => {
  const uploadForm = document.getElementById("uploadForm");
  const movieList = document.getElementById("movieList");
  const popup = document.getElementById("popup");
  const popupVideo = document.getElementById("popupVideo");
  const popupTitle = document.getElementById("popupTitle");
  const closePopup = document.getElementById("closePopup");

  uploadForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const title = document.getElementById("movieTitle").value;
    const genre = document.getElementById("movieGenre").value;
    const url = document.getElementById("movieUrl").value;

    // Extract YouTube video ID
    const videoId = extractYouTubeID(url);
    if (!videoId) {
      alert("Please enter a valid YouTube URL!");
      return;
    }

    const embedUrl = `https://www.youtube.com/embed/${videoId}`;

    // Create movie card
    const movieCard = document.createElement("div");
    movieCard.classList.add("movie-card");
    movieCard.innerHTML = `
      <iframe src="${embedUrl}" frameborder="0" allowfullscreen></iframe>
      <p>${title} (${genre})</p>
    `;

    // Click to open popup
    movieCard.addEventListener("click", () => {
      popup.style.display = "flex";
      popupVideo.innerHTML = `<iframe src="${embedUrl}" frameborder="0" allowfullscreen></iframe>`;
      popupTitle.textContent = `${title} (${genre})`;
    });

    movieList.appendChild(movieCard);
    uploadForm.reset();
  });

  // Close popup
  closePopup.addEventListener("click", () => {
    popup.style.display = "none";
    popupVideo.innerHTML = "";
  });

  // Extract YouTube ID
  function extractYouTubeID(url) {
    const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|\&v=)([^#\&\?]*).*/;
    const match = url.match(regExp);
    return (match && match[2].length === 11) ? match[2] : null;
  }
});
