DEVAN ANIME — ADMIN PANEL UPDATE
=================================

WHAT IS INCLUDED
----------------
- index.html, style.css, script.js: your existing website files, preserved and extended.
- public-episodes.js: loads episodes published from the admin panel onto the homepage.
- admin.html and admin.js: mobile-friendly, password-protected episode manager.
- functions/: Cloudflare Pages API routes for login, sessions, and episode management.
- migrations/0001_create_episodes.sql: creates the Cloudflare D1 episodes table.

IMPORTANT CURRENT STATUS
------------------------
This is the code package. The Admin Panel will NOT save episodes until the Cloudflare
D1 database, Functions deployment, and two server-side secrets are configured.

Your original website was deployed using Cloudflare Pages Direct Upload. The Cloudflare
dashboard drag-and-drop uploader does not compile the Pages Functions folder. To deploy
these backend functions, use Wrangler CLI on a computer/terminal, or create a Git-connected
Cloudflare Pages project. Cloudflare says an existing Direct Upload Pages project cannot
be switched to Git integration later. Do not delete your current live project.

The easiest supported route is usually to create a NEW Git-connected Pages project from
a GitHub repository, test it, then decide whether to move your domain/production traffic.
Alternatively, deploy this existing Direct Upload project using Wrangler CLI.

SETUP REQUIRED
--------------
1. Keep your existing assets/ folder beside index.html.
   This upload did not include the assets folder, so this ZIP does not replace it.
   Keep the logo and anime images already used by your site.

2. Create a Cloudflare D1 database named:
   devan-anime-db

3. Open the D1 database's Console in Cloudflare and run the complete contents of:
   migrations/0001_create_episodes.sql

4. In your Cloudflare Pages project's Settings > Functions > D1 database bindings,
   add a binding:
   Variable name: DB
   Database: devan-anime-db

5. In the Pages project's Settings > Variables and Secrets, add these Production secrets:
   ADMIN_PASSWORD = choose a strong, private admin password
   SESSION_SECRET = a long random secret (at least 32 random characters)
   Do not put either secret in HTML or JavaScript files. Do not share them in chat.

6. Deploy the complete project including the functions/ folder.
   Drag-and-drop deployment in the Cloudflare dashboard does not compile Pages Functions.
   Use Wrangler CLI or a Git-connected Pages deployment. If you choose GitHub, keep the
   repository private and include the functions/ and migrations/ folders.

7. After deployment, open:
   https://YOUR-SITE/admin.html
   Log in using the ADMIN_PASSWORD secret.

HOW TO USE
----------
- Choose an anime.
- Enter its episode number and title.
- Add a short description if desired.
- Add optional HTTPS thumbnail and authorized video URLs.
- Choose Published or Draft.
- Tap SAVE EPISODE.
- Published episodes appear in the homepage's Latest Episodes section.
- Use EDIT or DELETE from the Episode Library to manage entries.

SUPPORTED ANIME IDS
-------------------
Dragon Ball: dragon-ball
Naruto: naruto
One Piece: one-piece
Attack on Titan: attack-on-titan

VIDEO / COPYRIGHT NOTE
----------------------
Only add video links you own or are authorized to use. The current Dragon Ball player
in the original site still contains a sample flower test clip; it is not a real anime
episode. This first admin update displays a published video link as an external link
in the Latest Episodes shelf. It does not replace the existing sample player or host
anime video files.

SECURITY NOTES
--------------
- Admin login uses an HttpOnly, Secure, SameSite=Strict session cookie.
- Admin API endpoints require a valid signed session.
- Password and signing secret must be configured as Cloudflare secrets.
- Use a strong, unique password and keep it private.
- This is a first admin version; test it on a preview deployment before moving live traffic.

PRESERVED PROJECT FEATURES
--------------------------
Existing home/detail/watch views, search, genre filters, watchlist, Dragon Ball
153-episode static index, episode details, episode navigation, mobile navigation,
and current design styles are retained in the source files.

If a deployment error occurs, do not delete the current live site. Keep a backup of
the old files and share the exact Cloudflare error message for troubleshooting.


DEC 29 UPDATE — AUTOMATIC EPISODE GUIDE
---------------------------------------
The updated index.html/style.css/script.js add a shared episode guide for the automatically loaded anime catalogue. AniList MAL IDs are used to retrieve episode metadata from Tenrai API (https://api.tenrai.org/v1). Tenrai follows the Jikan v4 response schema; the old public Jikan endpoint was discontinued on 1 Oct 2026.

The admin form now accepts any safe anime ID, not only the original four. Open an anime on the public website, then open Admin; the last selected anime ID is remembered automatically. The API validates the ID format. Keep the exact ID when saving episodes (for example, anilist-12345).

The player checks /api/episodes for a published authorized video with the exact anime_id and episode_number. Public metadata APIs provide episode names/numbers, not playable anime files. Add only videos you own or are authorized to use.

The episode metadata service does not reliably provide TV season/arc groupings. Dragon Ball keeps its existing custom 9-saga index; other anime show an episode guide rather than fabricated seasons.

Keep your existing assets/ and anime-browse.js if present. Do not remove Cloudflare D1 bindings or secrets.
