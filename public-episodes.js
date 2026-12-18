(async function loadAdminPublishedEpisodes() {
  const grid = document.getElementById("latestEpisodesGrid");
  if (!grid) return;
  const animeNames = {
    "dragon-ball": "Dragon Ball",
    "naruto": "Naruto",
    "one-piece": "One Piece",
    "attack-on-titan": "Attack on Titan"
  };
  try {
    const response = await fetch("/api/episodes", { cache: "no-store" });
    if (!response.ok) throw new Error("Could not load episodes");
    const data = await response.json();
    const items = Array.isArray(data.episodes) ? data.episodes : [];
    grid.replaceChildren();
    if (!items.length) {
      const empty = document.createElement("p");
      empty.className = "legal-note";
      empty.textContent = "No new episodes have been published yet.";
      grid.append(empty);
      return;
    }
    for (const item of items) {
      const card = document.createElement("article");
      card.className = "admin-episode-card";
      if (item.thumbnail_url && /^https:\/\//i.test(item.thumbnail_url)) {
        const image = document.createElement("img");
        image.className = "admin-episode-thumb";
        image.src = item.thumbnail_url;
        image.alt = `${animeNames[item.anime_id] || "Anime"} episode thumbnail`;
        image.loading = "lazy";
        card.append(image);
      }
      const copy = document.createElement("div");
      const meta = document.createElement("div");
      meta.className = "admin-episode-meta";
      meta.textContent = `${animeNames[item.anime_id] || item.anime_id} · EP ${item.episode_number}`;
      const title = document.createElement("h3");
      title.textContent = item.title;
      const description = document.createElement("p");
      description.textContent = item.description || "Episode details coming soon.";
      copy.append(meta, title, description);
      if (item.video_url && /^https:\/\//i.test(item.video_url)) {
        const link = document.createElement("a");
        link.href = item.video_url;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        link.textContent = "OPEN AUTHORIZED VIDEO ↗";
        copy.append(link);
      }
      card.append(copy);
      grid.append(card);
    }
  } catch {
    const note = document.createElement("p");
    note.className = "legal-note";
    note.textContent = "Episode library will be available after the admin database is configured.";
    grid.replaceChildren(note);
  }
})(); 