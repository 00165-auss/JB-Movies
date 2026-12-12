const movies = [
  { title: "Midnight Whispers", category: "Horror", year: 2024, rating: 7.8, emoji: "👻", color: "#3a0d14" },
  { title: "The Last Cabin", category: "Horror", year: 2023, rating: 7.2, emoji: "🪓", color: "#2a1018" },
  { title: "Dark Hollow", category: "Horror", year: 2025, rating: 8.1, emoji: "🕯️", color: "#24122b" },
  { title: "Crimson Night", category: "Horror", year: 2022, rating: 6.9, emoji: "🦇", color: "#4a0a12" },
  { title: "Fast Lane", category: "Action", year: 2024, rating: 7.5, emoji: "🏎️", color: "#102a43" },
  { title: "Iron Fist City", category: "Action", year: 2023, rating: 7.0, emoji: "💥", color: "#3b2a10" },
  { title: "Laugh Out Loud", category: "Comedy", year: 2025, rating: 7.4, emoji: "😂", color: "#2b3a10" },
  { title: "Wedding Crashers Club", category: "Comedy", year: 2022, rating: 6.8, emoji: "🎉", color: "#3a1a30" },
  { title: "Broken Promises", category: "Drama", year: 2024, rating: 8.3, emoji: "🎭", color: "#1a2a3a" },
  { title: "Home Again", category: "Drama", year: 2023, rating: 7.9, emoji: "🏠", color: "#2a2a1a" },
  { title: "Beyond Orion", category: "Sci-Fi", year: 2025, rating: 8.0, emoji: "🚀", color: "#0d2a3a" },
  { title: "Neon Machine", category: "Sci-Fi", year: 2024, rating: 7.6, emoji: "🤖", color: "#1a0d3a" }
];

const grid = document.getElementById("grid");
const empty = document.getElementById("empty");
const search = document.getElementById("search");
const filters = document.getElementById("filters");

let activeCategory = "all";

function render() {
  const query = search.value.trim().toLowerCase();
  const list = movies.filter(m =>
    (activeCategory === "all" || m.category === activeCategory) &&
    m.title.toLowerCase().includes(query)
  );

  grid.innerHTML = list.map(m => `
    <article class="card">
      <div class="poster" style="background: linear-gradient(160deg, ${m.color}, #0b0b0f)">${m.emoji}</div>
      <div class="info">
        <h3>${m.title}</h3>
        <div class="meta">
          <span>${m.category} • ${m.year}</span>
          <span class="rating">★ ${m.rating}</span>
        </div>
      </div>
    </article>
  `).join("");

  empty.hidden = list.length > 0;
}

filters.addEventListener("click", e => {
  const btn = e.target.closest(".chip");
  if (!btn) return;
  document.querySelectorAll(".chip").forEach(c => c.classList.remove("active"));
  btn.classList.add("active");
  activeCategory = btn.dataset.cat;
  render();
});

search.addEventListener("input", render);

document.getElementById("year").textContent = new Date().getFullYear();
render();