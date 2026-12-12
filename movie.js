// Movie details page. The `movies` list comes from data.js.
const params = new URLSearchParams(window.location.search);
const id = Number(params.get("id"));
const movie = movies.find(m => m.id === id);
const detail = document.getElementById("detail");

if (!movie) {
  detail.innerHTML = "<p>Movie not found. <a href='index.html'>Go back home</a>.</p>";
} else {
  document.title = movie.title + " - JB Movies";

  detail.innerHTML = `
    <div class="detail">
      <div class="big-poster" style="background: linear-gradient(160deg, ${movie.color}, #0b0b0f)">${movie.emoji}</div>
      <div class="text">
        <h1>${movie.title}</h1>
        <div class="tags">
          <span class="tag red">${movie.category}</span>
          <span class="tag">${movie.year}</span>
          <span class="tag">${movie.duration}</span>
          <span class="tag rating">★ ${movie.rating}</span>
        </div>
        <h3>Plot</h3>
        <p>${movie.plot}</p>
        <h3>Cast</h3>
        <div class="cast">${movie.cast.map(c => `<span class="tag">${c}</span>`).join("")}</div>
        <div class="actions">
          <button class="btn" onclick="alert('Trailer coming soon!')">▶ Watch Trailer</button>
          <button class="btn-outline" id="fav">♡ Add to Favorites</button>
        </div>
      </div>
    </div>
  `;

  // Favorites saved in the browser (localStorage)
  const favBtn = document.getElementById("fav");
  const getFavs = () => JSON.parse(localStorage.getItem("jbFavs") || "[]");

  function updateFav() {
    favBtn.textContent = getFavs().includes(id) ? "♥ In Favorites" : "♡ Add to Favorites";
  }
  favBtn.addEventListener("click", () => {
    let favs = getFavs();
    favs = favs.includes(id) ? favs.filter(f => f !== id) : [...favs, id];
    localStorage.setItem("jbFavs", JSON.stringify(favs));
    updateFav();
  });
  updateFav();

  // Related movies (same category)
  const related = movies.filter(m => m.category === movie.category && m.id !== id).slice(0, 4);
  if (related.length) {
    document.getElementById("related-wrap").hidden = false;
    document.getElementById("related").innerHTML = related.map(m => `
      <a class="card" href="movie.html?id=${m.id}">
        <div class="poster" style="background: linear-gradient(160deg, ${m.color}, #0b0b0f)">${m.emoji}</div>
        <div class="info">
          <h3>${m.title}</h3>
          <div class="meta"><span>${m.category} • ${m.year}</span><span class="rating">★ ${m.rating}</span></div>
        </div>
      </a>
    `).join("");
  }
}

document.getElementById("year").textContent = new Date().getFullYear();