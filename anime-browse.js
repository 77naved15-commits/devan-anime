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
  let detailToken = 0;

  /* ---------- Styles ---------- */
  const style = document.createElement("style");
  style.textContent = `
    .ab-grid { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:12px; }
    @media(min-width:700px){ .ab-grid { grid-template-columns:repeat(4,minmax(0,1fr)); gap:16px; } }
    @media(min-width:1000px){ .ab-grid { grid-template-columns:repeat(5,minmax(0,1fr)); } }
    .ab-card { border:1px solid #ffffff20; border-radius:14px; overflow:hidden; background:linear-gradient(135deg,#191426,#0d0d18); cursor:pointer; transition:transform .2s ease,border-color .2s ease; }
    .ab-card:hover, .ab-card:focus { transform:translateY(-3px); border-color:#a96bff; outline:none; }
    .ab-card img { display:block; width:100%; aspect-ratio:2/3; object-fit:cover; background:#120f1e; }
    .ab-info { padding:10px; display:flex; flex-direction:column; gap:4px; }
    .ab-info strong { font-size:12px; line-height:1.35; color:#fff; display:-webkit-box; -webkit-line-clamp:2; -webkit-box-orient:vertical; overflow:hidden; }
    .ab-info small { font-size:10px; color:#aaa5b8; }
    .ab-score { color:#ffd479 !important; }
    .ab-pager { display:flex; align-items:center; justify-content:center; gap:14px; margin-top:22px; }
    .ab-pager button { padding:11px 18px; border-radius:30px; border:1px solid #9b55ff; background:#a855f72b; color:#fff; font-weight:700; font-size:12px; cursor:pointer; }
    .ab-pager button:disabled { opacity:.35; cursor:not-allowed; }
    .ab-pager span { font-size:12px; color:#ded6eb; }
    .ab-status { text-align:center; color:#aaa5b8; font-size:12px; margin-top:12px; }

    .ab-overlay { position:fixed; inset:0; z-index:9999; background:#000000d9; overflow-y:auto; -webkit-overflow-scrolling:touch; }
    .ab-sheet { max-width:860px; margin:0 auto; min-height:100%; background:#0d0d18; padding:14px 16px 48px; color:#fff; }
    @media(min-width:900px){ .ab-sheet { margin:24px auto; min-height:0; border-radius:18px; border:1px solid #ffffff20; } }
    .ab-close { padding:10px 16px; border-radius:30px; border:1px solid #9b55ff; background:#a855f72b; color:#fff; font-weight:700; font-size:12px; cursor:pointer; }
    .ab-top { display:flex; gap:14px; margin-top:16px; }
    .ab-poster { width:110px; flex:0 0 110px; aspect-ratio:2/3; object-fit:cover; border-radius:12px; background:#120f1e; border:1px solid #ffffff20; }
    @media(min-width:700px){ .ab-poster { width:160px; flex-basis:160px; } }
    .ab-meta { min-width:0; display:flex; flex-direction:column; gap:8px; }
    .ab-meta h2 { margin:0; font-size:clamp(17px,4.5vw,24px); line-height:1.25; }
    .ab-sub { margin:0; font-size:11px; color:#aaa5b8; }
    .ab-tags { display:flex; flex-wrap:wrap; gap:6px; }
    .ab-tags span { padding:5px 10px; border:1px solid #ffffff20; border-radius:30px; font-size:10px; color:#ded6eb; background:#ffffff08; }
    .ab-desc { margin:18px 0 0; font-size:13px; line-height:1.7; color:#cfc9dc; white-space:pre-line; }
    .ab-actions { display:flex; flex-wrap:wrap; gap:8px; margin-top:16px; }
    .ab-btn { display:inline-block; padding:10px 14px; border-radius:30px; border:1px solid #9b55ff; background:#a855f72b; color:#fff; text-decoration:none; font-weight:700; font-size:11px; }
    .ab-h3 { margin:28px 0 12px; font-size:15px; letter-spacing:.3px; }
    .ab-h3 em { color:#bd82ff; font-style:normal; }
    .ab-rel-grid { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:10px; }
    @media(min-width:700px){ .ab-rel-grid { grid-template-columns:repeat(3,minmax(0,1fr)); } }
    .ab-rel { display:flex; gap:10px; padding:8px; border:1px solid #ffffff20; border-radius:12px; background:#ffffff06; cursor:pointer; }
    .ab-rel:hover, .ab-rel:focus { border-color:#a96bff; outline:none; }
    .ab-rel img { width:44px; height:62px; flex:0 0 44px; object-fit:cover; border-radius:8px; background:#120f1e; }
    .ab-rel div { min-width:0; display:flex; flex-direction:column; gap:3px; }
    .ab-rel b { font-size:9px; color:#c28aff; letter-spacing:.4px; text-transform:uppercase; }
    .ab-rel strong { font-size:11px; line-height:1.3; display:-webkit-box; -webkit-line-clamp:2; -webkit-box-orient:vertical; overflow:hidden; }
    .ab-rel small { font-size:10px; color:#aaa5b8; }
    .ab-ep-list { display:flex; flex-direction:column; gap:8px; }
    .ab-ep { display:flex; align-items:center; gap:10px; padding:8px; border:1px solid #ffffff20; border-radius:12px; background:#ffffff06; color:#fff; text-decoration:none; }
    .ab-ep:hover { border-color:#a96bff; }
    .ab-ep img { width:84px; flex:0 0 84px; aspect-ratio:16/9; object-fit:cover; border-radius:8px; background:#120f1e; }
    .ab-ep span { font-size:12px; line-height:1.35; }
    .ab-ep small { display:block; margin-top:3px; font-size:10px; color:#aaa5b8; }
    .ab-note { font-size:11px; line-height:1.6; color:#aaa5b8; margin:10px 0 0; }
    .ab-loading { text-align:center; color:#aaa5b8; font-size:13px; padding:60px 0; }
  `;
  document.head.appendChild(style);
  grid.classList.add("ab-grid");

  /* ---------- Helpers ---------- */
  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  function safeUrl(value) {
    try {
      const url = new URL(value);
      return url.protocol === "https:" ? url.href : null;
    } catch (error) {
      return null;
    }
  }

  function cleanText(value) {
    return String(value || "")
      .replace(/<br\s*\/?>/gi, "\n")
      .replace(/<[^>]*>/g, "")
      .replace(/&amp;/g, "&")
      .replace(/&quot;/g, '"')
      .replace(/&#039;/g, "'")
      .trim();
  }

  function titleOf(media) {
    return (media.title && (media.title.english || media.title.romaji)) || "Untitled";
  }

  async function gql(query, variables) {
    const response = await fetch("https://graphql.anilist.co", {
      method: "POST",
      headers: { "Content-Type": "application/json", "Accept": "application/json" },
      body: JSON.stringify({ query: query, variables: variables })
    });
    if (!response.ok) throw new Error("Request failed");
    const result = await response.json();
    if (!result.data) throw new Error("No data");
    return result.data;
  }

  /* ---------- Browse list ---------- */
  const LIST_QUERY = `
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

  function render(items) {
    grid.replaceChildren();
    for (const item of items) {
      const name = titleOf(item);
      const card = el("div", "ab-card");
      card.tabIndex = 0;
      card.setAttribute("role", "button");
      card.setAttribute("aria-label", "Open " + name);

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
      card.addEventListener("click", () => openDetail(item.id));
      card.addEventListener("keydown", event => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          openDetail(item.id);
        }
      });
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
      const data = (await gql(LIST_QUERY, { page: targetPage, perPage: PER_PAGE })).Page;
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

  /* ---------- Detail popup ---------- */
  const overlay = el("div", "ab-overlay");
  overlay.hidden = true;
  const sheet = el("div", "ab-sheet");
  const closeBtn = el("button", "ab-close", "✕ CLOSE");
  closeBtn.type = "button";
  const body = el("div", "");
  sheet.append(closeBtn, body);
  overlay.appendChild(sheet);
  document.body.appendChild(overlay);

  function closeDetail() {
    detailToken++;
    overlay.hidden = true;
    document.body.style.overflow = "";
  }

  closeBtn.addEventListener("click", closeDetail);
  overlay.addEventListener("click", event => {
    if (event.target === overlay) closeDetail();
  });
  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && !overlay.hidden) closeDetail();
  });

  const DETAIL_QUERY = `
    query ($id: Int) {
      Media(id: $id, type: ANIME) {
        id
        title { romaji english }
        coverImage { large }
        description(asHtml: false)
        genres
        averageScore
        episodes
        status
        format
        seasonYear
        studios(isMain: true) { nodes { name } }
        trailer { id site }
        externalLinks { site url type }
        streamingEpisodes { title thumbnail url site }
        relations {
          edges {
            relationType
            node {
              id
              type
              format
              seasonYear
              title { romaji english }
              coverImage { medium }
            }
          }
        }
      }
    }
  `;

  const STATUS_LABELS = {
    FINISHED: "Completed",
    RELEASING: "Ongoing",
    NOT_YET_RELEASED: "Upcoming",
    CANCELLED: "Cancelled",
    HIATUS: "On Hiatus"
  };

  const RELATION_LABELS = {
    PARENT: "Main Story",
    PREQUEL: "Prequel",
    SEQUEL: "Sequel",
    SIDE_STORY: "Side Story",
    SPIN_OFF: "Spin-off",
    ALTERNATIVE: "Alternative",
    SUMMARY: "Summary",
    COMPILATION: "Compilation",
    CHARACTER: "Same Characters",
    OTHER: "Related"
  };
  const RELATION_ORDER = ["PARENT", "PREQUEL", "SEQUEL", "SIDE_STORY", "SPIN_OFF", "ALTERNATIVE", "SUMMARY", "COMPILATION", "CHARACTER", "OTHER"];

  function formatLabel(value) {
    return String(value || "").replace(/_/g, " ");
  }

  function renderDetail(media) {
    body.replaceChildren();
    const name = titleOf(media);

    /* Top: poster + info */
    const top = el("div", "ab-top");
    const poster = document.createElement("img");
    poster.className = "ab-poster";
    poster.src = media.coverImage && media.coverImage.large ? media.coverImage.large : "assets/devan-mark.png";
    poster.alt = name;

    const meta = el("div", "ab-meta");
    meta.appendChild(el("h2", "", name));
    if (media.title && media.title.romaji && media.title.romaji !== name) {
      meta.appendChild(el("p", "ab-sub", media.title.romaji));
    }
    const tags = el("div", "ab-tags");
    if (media.format) tags.appendChild(el("span", "", formatLabel(media.format)));
    if (media.status) tags.appendChild(el("span", "", STATUS_LABELS[media.status] || formatLabel(media.status)));
    if (media.episodes) tags.appendChild(el("span", "", media.episodes + " episodes"));
    if (media.seasonYear) tags.appendChild(el("span", "", String(media.seasonYear)));
    if (media.averageScore) tags.appendChild(el("span", "", "★ " + (media.averageScore / 10).toFixed(1)));
    for (const genre of (media.genres || []).slice(0, 4)) tags.appendChild(el("span", "", genre));
    meta.appendChild(tags);
    const studio = media.studios && media.studios.nodes && media.studios.nodes[0];
    if (studio) meta.appendChild(el("p", "ab-sub", "Studio: " + studio.name));
    top.append(poster, meta);
    body.appendChild(top);

    /* Description */
    const description = cleanText(media.description);
    body.appendChild(el("p", "ab-desc", description || "No description available yet."));

    /* Actions: trailer + official streaming links */
    const actions = el("div", "ab-actions");
    if (media.trailer && media.trailer.site === "youtube" && media.trailer.id) {
      const trailer = el("a", "ab-btn", "▶ WATCH TRAILER");
      trailer.href = "https://www.youtube.com/watch?v=" + encodeURIComponent(media.trailer.id);
      trailer.target = "_blank";
      trailer.rel = "noopener noreferrer";
      actions.appendChild(trailer);
    }
    const streamLinks = (media.externalLinks || []).filter(link => link.type === "STREAMING" && safeUrl(link.url));
    for (const link of streamLinks) {
      const a = el("a", "ab-btn", "WATCH ON " + String(link.site).toUpperCase() + " ↗");
      a.href = safeUrl(link.url);
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      actions.appendChild(a);
    }
    if (actions.children.length) body.appendChild(actions);

    /* Seasons and related */
    const edges = ((media.relations && media.relations.edges) || [])
      .filter(edge => edge.node && edge.node.type === "ANIME")
      .sort((a, b) => RELATION_ORDER.indexOf(a.relationType) - RELATION_ORDER.indexOf(b.relationType));

    const relHeading = el("h3", "ab-h3");
    relHeading.append("Seasons & ", el("em", "", "Related"));
    body.appendChild(relHeading);
    if (edges.length) {
      const relGrid = el("div", "ab-rel-grid");
      for (const edge of edges) {
        const node = edge.node;
        const card = el("div", "ab-rel");
        card.tabIndex = 0;
        card.setAttribute("role", "button");
        const thumb = document.createElement("img");
        thumb.src = node.coverImage && node.coverImage.medium ? node.coverImage.medium : "assets/devan-mark.png";
        thumb.alt = titleOf(node);
        thumb.loading = "lazy";
        const text = el("div", "");
        text.appendChild(el("b", "", RELATION_LABELS[edge.relationType] || "Related"));
        text.appendChild(el("strong", "", titleOf(node)));
        const sub = [node.format ? formatLabel(node.format) : "", node.seasonYear || ""].filter(Boolean).join(" · ");
        if (sub) text.appendChild(el("small", "", sub));
        card.append(thumb, text);
        card.addEventListener("click", () => openDetail(node.id));
        card.addEventListener("keydown", event => {
          if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            openDetail(node.id);
          }
        });
        relGrid.appendChild(card);
      }
      body.appendChild(relGrid);
    } else {
      body.appendChild(el("p", "ab-note", "No other seasons or related anime listed yet."));
    }

    /* Episodes */
    const epHeading = el("h3", "ab-h3");
    epHeading.append("", el("em", "", "Episodes"));
    body.appendChild(epHeading);
    const episodes = (media.streamingEpisodes || []).filter(ep => safeUrl(ep.url));
    if (episodes.length) {
      const list = el("div", "ab-ep-list");
      for (const ep of episodes.slice(0, 60)) {
        const row = el("a", "ab-ep");
        row.href = safeUrl(ep.url);
        row.target = "_blank";
        row.rel = "noopener noreferrer";
        if (ep.thumbnail && safeUrl(ep.thumbnail)) {
          const thumb = document.createElement("img");
          thumb.src = safeUrl(ep.thumbnail);
          thumb.alt = "";
          thumb.loading = "lazy";
          row.appendChild(thumb);
        }
        const text = el("span", "", ep.title || "Episode");
        text.appendChild(el("small", "", "Opens on " + (ep.site || "official site") + " ↗"));
        row.appendChild(text);
        list.appendChild(row);
      }
      body.appendChild(list);
      if (episodes.length > 60) {
        body.appendChild(el("p", "ab-note", "Showing the first 60 episodes."));
      }
    } else {
      const total = media.episodes ? "This anime has " + media.episodes + " episodes. " : "";
      body.appendChild(el("p", "ab-note", total + "An episode list with official links is not available for this title yet."));
    }
    body.appendChild(el("p", "ab-note", "Episode and watch links open official sources. Devan Anime does not host these videos."));
  }

  async function openDetail(id) {
    const token = ++detailToken;
    overlay.hidden = false;
    document.body.style.overflow = "hidden";
    overlay.scrollTop = 0;
    body.replaceChildren(el("p", "ab-loading", "Loading anime details…"));
    try {
      const data = await gql(DETAIL_QUERY, { id: id });
      if (token !== detailToken) return;
      renderDetail(data.Media);
      overlay.scrollTop = 0;
    } catch (error) {
      if (token !== detailToken) return;
      body.replaceChildren(el("p", "ab-loading", "Could not load details right now. Please try again."));
    }
  }

  load(1, false);
})();
