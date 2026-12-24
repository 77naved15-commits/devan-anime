(function () {
  const PER_PAGE = 20;
  const grid = document.getElementById("browseGrid");
  if (!grid) return;

  const prevBtn = document.getElementById("browsePrev");
  const nextBtn = document.getElementById("browseNext");
  const label = document.getElementById("browsePageLabel");
  const status = document.getElementById("browseStatus");
  const section = document.getElementById("browseSection");

  let page = 1;
  let loading = false;
  let hasNext = false;

  const style = document.createElement("style");
  style.textContent = `
    .ab-grid { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:12px; }
    @media(min-width:700px){ .ab-grid { grid-template-columns:repeat(4,minmax(0,1fr)); gap:16px; } }
    @media(min-width:1000px){ .ab-grid { grid-template-columns:repeat(5,minmax(0,1fr)); } }
    .ab-card { border:1px solid #ffffff20; border-radius:14px; overflow:hidden; background:linear-gradient(135deg,#191426,#0d0d18); }
    .ab-card img { display:block; width:100%; aspect-ratio:2/3; object-fit:cover; background:#120f1e; }
    .ab-info { padding:10px; display:flex; flex-direction:column; gap:4px; }
    .ab-info strong { font-size:12px; line-height:1.35; color:#fff; display:-webkit-box; -webkit-line-clamp:2; -webkit-box-orient:vertical; overflow:hidden; }
    .ab-info small { font-size:10px; color:#aaa5b8; }
    .ab-score { color:#ffd479; }
    .ab-pager { display:flex; align-items:center; justify-content:center; gap:14px; margin-top:22px; }
    .ab-pager button { padding:11px 18px; border-radius:30px; border:1px solid #9b55ff; background:#a855f72b; color:#fff; font-weight:700; font-size:12px; cursor:pointer; }
    .ab-pager button:disabled { opacity:.35; cursor:not-allowed; }
    .ab-pager span { font-size:12px; color:#ded6eb; }
    .ab-status { text-align:center; color:#aaa5b8; font-size:12px; margin-top:12px; }
  `;
  document.head.appendChild(style);
  grid.classList.add("ab-grid");

  const QUERY = `
    query ($page: Int, $perPage: Int) {
      Page(page: $page, perPage: $perPage) {
        pageInfo { hasNextPage }
        media(type: ANIME, sort: POPULARITY_DESC, isAdult: false) {
          id
          title { romaji english }
          coverImage { large }
          genres
          averageScore
        }
      }
    }
  `;

  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  function render(items) {
    grid.replaceChildren();
    for (const item of items) {
      const name = item.title.english || item.title.romaji || "Untitled";
      const card = el("div", "ab-card");

      const img = document.createElement("img");
      img.src = item.coverImage && item.coverImage.large ? item.coverImage.large : "assets/devan-mark.png";
      img.alt = name;
      img.loading = "lazy";

      const info = el("div", "ab-info");
      info.appendChild(el("strong", "", name));
      const genres = (item.genres || []).slice(0, 2).join(" · ");
      if (genres) info.appendChild(el("small", "", genres));
      if (item.averageScore) {
        info.appendChild(el("small", "ab-score", "★ " + (item.averageScore / 10).toFixed(1)));
      }

      card.append(img, info);
      grid.appendChild(card);
    }
  }

  function updateButtons() {
    prevBtn.disabled = loading || page <= 1;
    nextBtn.disabled = loading || !hasNext;
    label.textContent = "Page " + page;
  }

  async function load(targetPage, shouldScroll) {
    if (loading) return;
    loading = true;
    status.textContent = "Loading anime…";
    updateButtons();
    try {
      const response = await fetch("https://graphql.anilist.co", {
        method: "POST",
        headers: { "Content-Type": "application/json", "Accept": "application/json" },
        body: JSON.stringify({ query: QUERY, variables: { page: targetPage, perPage: PER_PAGE } })
      });
      if (!response.ok) throw new Error("Request failed");
      const result = await response.json();
      const data = result.data.Page;
      page = targetPage;
      hasNext = data.pageInfo.hasNextPage;
      render(data.media);
      status.textContent = "";
      if (shouldScroll) section.scrollIntoView({ behavior: "smooth", block: "start" });
    } catch (error) {
      status.textContent = "Could not load anime right now. Please try again.";
    } finally {
      loading = false;
      updateButtons();
    }
  }

  prevBtn.addEventListener("click", () => load(page - 1, true));
  nextBtn.addEventListener("click", () => load(page + 1, true));
  load(1, false);
})();