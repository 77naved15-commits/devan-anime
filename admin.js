const loginPanel = document.getElementById("loginPanel");
const dashboard = document.getElementById("dashboard");
const loginForm = document.getElementById("loginForm");
const loginStatus = document.getElementById("loginStatus");
const episodeForm = document.getElementById("episodeForm");
const formStatus = document.getElementById("formStatus");
const episodeList = document.getElementById("adminEpisodeList");
const animeNames = {
  "dragon-ball": "Dragon Ball",
  "naruto": "Naruto",
  "one-piece": "One Piece",
  "attack-on-titan": "Attack on Titan"
};

// Reuse the last anime opened on the public catalogue so the admin can publish
// episode metadata/video URLs for any automatically generated anime card.
try {
  const lastAnimeId = localStorage.getItem("devanAnimeCurrentId");
  const animeIdInput = document.getElementById("animeId");
  if (lastAnimeId && animeIdInput) animeIdInput.value = lastAnimeId;
} catch {}
let editingId = null;

function showStatus(node, message, isError = false) {
  node.textContent = message;
  node.hidden = false;
  node.classList.toggle("error", isError);
}
async function api(url, options = {}) {
  const response = await fetch(url, {
    credentials: "same-origin",
    ...options,
    headers: { "Content-Type": "application/json", ...(options.headers || {}) }
  });
  let data = {};
  try { data = await response.json(); } catch {}
  if (!response.ok) throw new Error(data.error || `Request failed (${response.status})`);
  return data;
}
function setLoggedIn(value) {
  loginPanel.hidden = value;
  dashboard.hidden = !value;
}
function resetForm() {
  editingId = null;
  episodeForm.reset();
  try {
    const lastAnimeId = localStorage.getItem("devanAnimeCurrentId");
    const animeIdInput = document.getElementById("animeId");
    if (lastAnimeId && animeIdInput) animeIdInput.value = lastAnimeId;
  } catch {}
  document.getElementById("episodeStatus").value = "published";
  document.getElementById("formHeading").textContent = "ADD NEW EPISODE";
  document.getElementById("saveEpisodeBtn").textContent = "＋ SAVE EPISODE";
  document.getElementById("cancelEditBtn").hidden = true;
  formStatus.hidden = true;
}
function fieldValue(id) {
  return document.getElementById(id).value.trim();
}
function episodePayload() {
  return {
    anime_id: fieldValue("animeId"),
    episode_number: Number(fieldValue("episodeNumber")),
    title: fieldValue("episodeTitle"),
    description: fieldValue("episodeDescription"),
    thumbnail_url: fieldValue("thumbnailUrl"),
    video_url: fieldValue("videoUrl"),
    video_sources_text: fieldValue("videoSources"),
    status: fieldValue("episodeStatus")
  };
}
function makeText(tag, className, value) {
  const el = document.createElement(tag);
  if (className) el.className = className;
  el.textContent = value;
  return el;
}
function renderEpisodes(items) {
  episodeList.replaceChildren();
  document.getElementById("episodeTotal").textContent = `${items.length} saved episode${items.length === 1 ? "" : "s"}`;
  if (!items.length) {
    episodeList.append(makeText("p", "admin-empty", "No episodes added yet. Use the form above to add your first episode."));
    return;
  }
  for (const item of items) {
    const row = makeText("div", "admin-list-row", "");
    const copy = makeText("div", "admin-list-copy", "");
    copy.append(
      makeText("strong", "", `${animeNames[item.anime_id] || item.anime_id} · EP ${item.episode_number}: ${item.title}`),
      makeText("small", "", `${item.status.toUpperCase()}${item.description ? " · " + item.description.slice(0, 110) : ""}`)
    );
    const actions = makeText("div", "admin-list-actions", "");
    const edit = makeText("button", "admin-btn", "EDIT");
    edit.type = "button";
    edit.addEventListener("click", () => startEdit(item));
    const remove = makeText("button", "admin-btn danger", "DELETE");
    remove.type = "button";
    remove.addEventListener("click", () => deleteEpisode(item));
    actions.append(edit, remove);
    row.append(copy, actions);
    episodeList.append(row);
  }
}
async function loadEpisodes() {
  episodeList.replaceChildren(makeText("p", "admin-empty", "Loading episodes…"));
  try {
    const data = await api("/api/admin/episodes");
    renderEpisodes(data.episodes || []);
  } catch (error) {
    showStatus(formStatus, error.message, true);
    if (error.message.toLowerCase().includes("log in")) setLoggedIn(false);
    episodeList.replaceChildren(makeText("p", "admin-empty", "Could not load episodes."));
  }
}
function startEdit(item) {
  editingId = item.id;
  document.getElementById("animeId").value = item.anime_id;
  document.getElementById("episodeNumber").value = item.episode_number;
  document.getElementById("episodeTitle").value = item.title;
  document.getElementById("episodeDescription").value = item.description || "";
  document.getElementById("thumbnailUrl").value = item.thumbnail_url || "";
  document.getElementById("videoUrl").value = item.video_url || "";
  document.getElementById("videoSources").value = (Array.isArray(item.video_sources) ? item.video_sources : []).map(source => `${source.name} | ${source.url}`).join("\n");
  document.getElementById("episodeStatus").value = item.status;
  document.getElementById("formHeading").textContent = "EDIT EPISODE";
  document.getElementById("saveEpisodeBtn").textContent = "SAVE CHANGES";
  document.getElementById("cancelEditBtn").hidden = false;
  formStatus.hidden = true;
  window.scrollTo({ top: 0, behavior: "smooth" });
}
async function deleteEpisode(item) {
  if (!window.confirm(`Delete ${animeNames[item.anime_id]} episode ${item.episode_number}?`)) return;
  try {
    await api(`/api/admin/episodes/${item.id}`, { method: "DELETE" });
    if (editingId === item.id) resetForm();
    await loadEpisodes();
    showStatus(formStatus, "Episode deleted.");
  } catch (error) {
    showStatus(formStatus, error.message, true);
  }
}
loginForm.addEventListener("submit", async event => {
  event.preventDefault();
  loginStatus.hidden = true;
  const button = loginForm.querySelector("button[type=submit]");
  button.disabled = true;
  try {
    await api("/api/admin/login", {
      method: "POST",
      body: JSON.stringify({ password: document.getElementById("adminPassword").value })
    });
    document.getElementById("adminPassword").value = "";
    setLoggedIn(true);
    await loadEpisodes();
  } catch (error) {
    showStatus(loginStatus, error.message, true);
  } finally {
    button.disabled = false;
  }
});
episodeForm.addEventListener("submit", async event => {
  event.preventDefault();
  formStatus.hidden = true;
  const button = document.getElementById("saveEpisodeBtn");
  button.disabled = true;
  try {
    const payload = episodePayload();
    const url = editingId ? `/api/admin/episodes/${editingId}` : "/api/admin/episodes";
    await api(url, { method: editingId ? "PATCH" : "POST", body: JSON.stringify(payload) });
    resetForm();
    await loadEpisodes();
    showStatus(formStatus, "Episode saved successfully.");
  } catch (error) {
    showStatus(formStatus, error.message, true);
  } finally {
    button.disabled = false;
  }
});
document.getElementById("cancelEditBtn").addEventListener("click", resetForm);
document.getElementById("refreshBtn").addEventListener("click", loadEpisodes);
document.getElementById("logoutBtn").addEventListener("click", async () => {
  try { await api("/api/admin/logout", { method: "POST", body: "{}" }); } catch {}
  setLoggedIn(false);
  resetForm();
});
(async function checkExistingSession() {
  try {
    await api("/api/admin/session");
    setLoggedIn(true);
    await loadEpisodes();
  } catch {
    setLoggedIn(false);
  }
})();
