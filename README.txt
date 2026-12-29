DEVAN ANIME — WATCHING SYSTEM UPDATE
===================================

This package extends the supplied Devan Anime project. It keeps the existing
catalogue, detail pages, styling, and admin login flow while adding named
alternate direct-video sources per episode, player server switching, exact
single-episode API lookup, resume progress, and auto-next.

IMPORTANT — MERGE, DO NOT DELETE
--------------------------------
The uploaded source package did not contain the site's assets/ folder or
anime-browse.js. Keep those existing files from the live GitHub repository.
Do not delete or replace them with this package. Merge the files in this ZIP
into the matching paths in the full repository.

WHAT CHANGED
------------
- index.html: adds a video-server selector below the player.
- script.js: loads an exact anime/episode record, switches named video sources,
  remembers playback position in this browser, and advances to the next episode
  when the current video ends (when the next episode is within the known range).
- admin.html/admin.js: admin can add up to 8 alternate servers per episode.
- functions/api/admin/episodes/: saves and returns the alternate source list.
- functions/api/episodes.js: returns parsed source lists and supports exact lookup:
  /api/episodes?anime_id=dragon-ball&episode_number=1
- migrations/0003_add_video_sources.sql: adds the video_sources JSON-text column.

ALTERNATE SERVER ENTRY FORMAT
-----------------------------
In Admin, enter one source per line:
Server 1 | https://your-authorized-host.example/episode.mp4
Server 2 | https://another-authorized-host.example/episode.mp4

Use HTTPS direct media URLs that you own or are authorized to use. The built-in
HTML video player supports formats/codecs supported by the visitor's browser,
commonly MP4/H.264 and WebM. This update does not make arbitrary web pages or
embed-only URLs playable, and it does not discover or provide anime streams.

DATABASE MIGRATIONS
-------------------
Run migrations in order only if they have not already been applied:
1. 0001_create_episodes.sql — new database only.
2. 0002_allow_dynamic_anime_ids.sql — if the earlier restricted table exists.
3. 0003_add_video_sources.sql — required for this update.

If 0001 and 0002 were already applied to your existing database, run ONLY
0003_add_video_sources.sql. Do not rerun earlier migrations.

DEPLOYMENT
----------
Merge these files into the complete GitHub repository, preserving assets/ and
any other existing site files. Commit and push. Cloudflare Pages should deploy
from the connected Git repository. Ensure the existing D1 binding is named DB.
Keep ADMIN_PASSWORD and SESSION_SECRET as Cloudflare secrets; never put them
in frontend files or share them in chat.

TESTING AFTER DEPLOY
--------------------
1. Open /admin.html and sign in.
2. Add or edit one test episode that you own or are authorized to stream.
3. Put its primary URL in PRIMARY VIDEO URL and optional alternate URLs in
   ALTERNATE SERVERS using the format above.
4. Publish it and open the matching anime episode in the watch page.
5. If there are at least two valid sources, VIDEO SERVER selector appears.
6. Try each source. A URL can still fail if the host blocks playback/CORS,
   requires cookies, uses an unsupported codec, or is not a direct media URL.

LIMITATIONS
-----------
- This is not a provider-wide catalogue-to-video resolver. Metadata/catalogue
  availability does not mean a playable stream exists.
- It does not scrape AnimeRulz, AniWatch, or other unauthorized sources.
- Auto-next follows the current episode numbering and known episode count.
- Playback resume is stored locally in the same browser/device.
- HLS/DASH and iframe-only providers need a separate authorized integration and
  player library; they are not included in this direct-video update.

TESTS RUN
---------
- JavaScript syntax checks passed for updated browser and API files.
- SQLite migration chain tested from the included 0001 + 0002 + 0003 scripts.
- Dynamic anime ID insert and video_sources column verified.
