// All 21 anime with verified high-resolution posters and landscape wallpapers
const animeList = [
  {
    name: "Dragon Ball Super",
    categories: ["Action", "Adventure"],
    poster: "https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx21175-EH06qlfF8TnB.jpg",
    wallpaper: "https://s4.anilist.co/file/anilistcdn/media/anime/banner/21175-Qo9gdGPUm4Im.jpg",
    accent: "#3b82f6"
  },
  {
    name: "Dragon Ball Z",
    categories: ["Action", "Classic"],
    poster: "https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx813-ZhnFNOeCU5dQ.png",
    wallpaper: "https://s4.anilist.co/file/anilistcdn/media/anime/banner/813-03ZLvWJgR6Wd.jpg",
    accent: "#f59e0b"
  },
  {
    name: "Dragon Ball Classic",
    categories: ["Adventure", "Classic"],
    poster: "https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx223-scE5uJfXqqj8.png",
    wallpaper: "https://s4.anilist.co/file/anilistcdn/media/anime/banner/223-vyRuUBBYfcUb.jpg",
    accent: "#f97316"
  },
  {
    name: "Dragon Ball Daima",
    categories: ["Action", "Adventure"],
    poster: "https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx170083-GTwRrhTApcLR.png",
    wallpaper: "https://s4.anilist.co/file/anilistcdn/media/anime/banner/170083-SYCCWWlq3hqF.jpg",
    accent: "#ef4444"
  },
  {
    name: "One Piece",
    categories: ["Action", "Adventure"],
    poster: "https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx21-ELSYx3yMPcKM.jpg",
    wallpaper: "https://s4.anilist.co/file/anilistcdn/media/anime/banner/21-wf37VakJmZqs.jpg",
    accent: "#e11d48"
  },
  {
    name: "Naruto",
    categories: ["Action", "Classic"],
    poster: "https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx20-dE6UHbFFg1A5.jpg",
    wallpaper: "https://s4.anilist.co/file/anilistcdn/media/anime/banner/20-HHxhPj5JD13a.jpg",
    accent: "#f97316"
  },
  {
    name: "Naruto Shippuden",
    categories: ["Action", "Adventure"],
    poster: "https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx1735-kGfVm0YqCPcu.png",
    wallpaper: "https://s4.anilist.co/file/anilistcdn/media/anime/banner/1735.jpg",
    accent: "#ea580c"
  },
  {
    name: "Bleach",
    categories: ["Action", "Classic"],
    poster: "https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx269-d2GmRkJbMopq.png",
    wallpaper: "https://s4.anilist.co/file/anilistcdn/media/anime/banner/269-08ar2HJOUAuL.jpg",
    accent: "#0ea5e9"
  },
  {
    name: "Attack on Titan",
    categories: ["Action"],
    poster: "https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx16498-buvcRTBx4NSm.jpg",
    wallpaper: "https://s4.anilist.co/file/anilistcdn/media/anime/banner/16498-8jpFCOcDmneX.jpg",
    accent: "#b91c1c"
  },
  {
    name: "Demon Slayer",
    categories: ["Action", "Adventure"],
    poster: "https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx101922-WBsBl0ClmgYL.jpg",
    wallpaper: "https://s4.anilist.co/file/anilistcdn/media/anime/banner/101922-33MtJGsUSxga.jpg",
    accent: "#10b981"
  },
  {
    name: "Solo Leveling",
    categories: ["Action", "Adventure"],
    poster: "https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx151807-it355ZgzquUd.png",
    wallpaper: "https://s4.anilist.co/file/anilistcdn/media/anime/banner/151807-37yfQA3ym8PA.jpg",
    accent: "#8b5cf6"
  },
  {
    name: "Jujutsu Kaisen",
    categories: ["Action"],
    poster: "https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx113415-LHBAeoZDIsnF.jpg",
    wallpaper: "https://s4.anilist.co/file/anilistcdn/media/anime/banner/113415-jQBSkxWAAk83.jpg",
    accent: "#6366f1"
  },
  {
    name: "Dan Da Dan",
    categories: ["Action", "Adventure"],
    poster: "https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx171018-60q1B6GK2Ghb.jpg",
    wallpaper: "https://s4.anilist.co/file/anilistcdn/media/anime/banner/171018-SpwPNAduszXl.jpg",
    accent: "#ec4899"
  },
  {
    name: "One Punch Man",
    categories: ["Action"],
    poster: "https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx21087-B5DHjqZ3kW4b.jpg",
    wallpaper: "https://s4.anilist.co/file/anilistcdn/media/anime/banner/21087-sHb9zUZFsHe1.jpg",
    accent: "#eab308"
  },
  {
    name: "Blue Lock",
    categories: ["Sports"],
    poster: "https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx137822-U8naszP96vzC.png",
    wallpaper: "https://s4.anilist.co/file/anilistcdn/media/anime/banner/137822-oevspckMGLuY.jpg",
    accent: "#2563eb"
  },
  {
    name: "Haikyuu",
    categories: ["Sports"],
    poster: "https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx20464-ooZUyBe4ptp9.png",
    wallpaper: "https://s4.anilist.co/file/anilistcdn/media/anime/banner/20464-PpYjO9cPN1gs.jpg",
    accent: "#f97316"
  },
  {
    name: "Black Clover",
    categories: ["Action", "Adventure"],
    poster: "https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx97940-fyh8o7gNbha0.png",
    wallpaper: "https://s4.anilist.co/file/anilistcdn/media/anime/banner/97940-1URQdQ4U1a0b.jpg",
    accent: "#9333ea"
  },
  {
    name: "Beyblade G Revolution",
    categories: ["Sports", "Classic"],
    poster: "https://media.kitsu.app/anime/poster_images/1498/large.jpg",
    wallpaper: "https://s4.anilist.co/file/anilistcdn/media/anime/banner/1668-ghcz3mGjyZLD.jpg",
    accent: "#06b6d4"
  },
  {
    name: "Beyblade V Force",
    categories: ["Sports", "Classic"],
    poster: "https://media.kitsu.app/anime/poster_images/1499/large.jpg",
    wallpaper: "https://s4.anilist.co/file/anilistcdn/media/anime/banner/1669-ACAcvmtvUkdR.jpg",
    accent: "#0284c7"
  },
  {
    name: "Beyblade Burst",
    categories: ["Sports", "Action"],
    poster: "https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx21236-8B4fORbuUp6v.jpg",
    wallpaper: "https://s4.anilist.co/file/anilistcdn/media/anime/banner/21236-MOfj4yGKUvQR.jpg",
    accent: "#ef4444"
  },
  {
    name: "Beyblade Metal Fusion",
    categories: ["Sports", "Action", "Classic"],
    poster: "https://media.kitsu.app/anime/poster_images/4365/large.jpg",
    wallpaper: "https://images2.alphacoders.com/104/1045228.png",
    accent: "#3b82f6"
  }
];

const grid = document.getElementById("animeGrid");
const searchInput = document.getElementById("searchInput");
const filterButtons = document.querySelectorAll(".filter");
const emptyMessage = document.getElementById("emptyMessage");
const animeCount = document.getElementById("animeCount");
const bgWallpaper = document.getElementById("bgWallpaper");

let activeCategory = "All";
let activeHoverToken = 0;

// Clean SVG artwork fallback so cards and wallpapers still look polished if offline
function escapeXml(text) {
  return text.replace(/[<>&'"]/g, (char) => {
    const entities = { "<": "&lt;", ">": "&gt;", "&": "&amp;", "'": "&apos;", '"': "&quot;" };
    return entities[char];
  });
}

function createFallbackArtwork(anime, isLandscape) {
  const width = isLandscape ? 1280 : 400;
  const height = isLandscape ? 720 : 600;
  const safeTitle = escapeXml(anime.name);
  const safeCategory = escapeXml(anime.categories.join(" • "));

  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
      <defs>
        <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#0b0c16"/>
          <stop offset="55%" stop-color="#17192c"/>
          <stop offset="100%" stop-color="${anime.accent}" stop-opacity="0.55"/>
        </linearGradient>
      </defs>
      <rect width="100%" height="100%" fill="url(#g)"/>
      <circle cx="${width * 0.8}" cy="${height * 0.25}" r="${width * 0.24}" fill="${anime.accent}" fill-opacity="0.18"/>
      <text x="50%" y="48%" text-anchor="middle" fill="#ffffff" font-family="Arial, sans-serif" font-weight="800" font-size="${isLandscape ? 52 : 24}">${safeTitle}</text>
      <text x="50%" y="56%" text-anchor="middle" fill="#c7c9dc" font-family="Arial, sans-serif" font-weight="600" font-size="${isLandscape ? 22 : 14}">${safeCategory}</text>
    </svg>
  `.trim();

  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

// Change the full website background wallpaper when hovering a card
function setBackgroundWallpaper(anime) {
  const token = ++activeHoverToken;
  const loader = new Image();

  loader.onload = () => {
    if (token !== activeHoverToken) return;
    bgWallpaper.style.backgroundImage = `url("${anime.wallpaper}")`;
    bgWallpaper.classList.add("is-active");
  };

  loader.onerror = () => {
    if (token !== activeHoverToken) return;
    bgWallpaper.style.backgroundImage = `url("${createFallbackArtwork(anime, true)}")`;
    bgWallpaper.classList.add("is-active");
  };

  loader.src = anime.wallpaper;
}

// Restore the default background when the cursor leaves the card
function resetBackgroundWallpaper() {
  activeHoverToken++;
  bgWallpaper.classList.remove("is-active");
}

// Render cards matching the search text and active category
function renderAnime() {
  const query = searchInput.value.trim().toLowerCase();

  const filtered = animeList.filter((anime) => {
    const matchesCategory =
      activeCategory === "All" || anime.categories.includes(activeCategory);
    const matchesSearch =
      anime.name.toLowerCase().includes(query) ||
      anime.categories.some((cat) => cat.toLowerCase().includes(query));

    return matchesCategory && matchesSearch;
  });

  grid.innerHTML = "";
  animeCount.textContent = filtered.length;
  emptyMessage.hidden = filtered.length > 0;

  filtered.forEach((anime) => {
    const card = document.createElement("article");
    card.className = "anime-card";
    card.tabIndex = 0;

    const posterWrap = document.createElement("div");
    posterWrap.className = "poster-wrap";

    const tag = document.createElement("span");
    tag.className = "card-tag";
    tag.textContent = anime.categories[0];

    const img = document.createElement("img");
    img.src = anime.poster;
    img.alt = `${anime.name} poster`;
    img.loading = "lazy";
    img.addEventListener("error", () => {
      img.src = createFallbackArtwork(anime, false);
    });

    posterWrap.append(tag, img);

    const title = document.createElement("h3");
    title.textContent = anime.name;

    const subtitle = document.createElement("p");
    subtitle.textContent = anime.categories.join(" • ");

    card.append(posterWrap, title, subtitle);

    // Full-site wallpaper preview on hover / keyboard focus
    card.addEventListener("mouseenter", () => setBackgroundWallpaper(anime));
    card.addEventListener("mouseleave", resetBackgroundWallpaper);
    card.addEventListener("focus", () => setBackgroundWallpaper(anime));
    card.addEventListener("blur", resetBackgroundWallpaper);

    grid.appendChild(card);
  });
}

// Search input listener
searchInput.addEventListener("input", renderAnime);

// Category filter button listeners
filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    filterButtons.forEach((btn) => btn.classList.remove("active"));
    button.classList.add("active");
    activeCategory = button.dataset.category || "All";
    renderAnime();
  });
});

// Initial render
renderAnime();
