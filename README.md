# HUSH

A multiplayer VR horror game for the browser (Meta Quest 2/3, or a PC with mouse and keyboard).
One player is the creature, everyone else tries to survive.

The game uses free CC0 textures and 3D models from [Poly Haven](https://polyhaven.com).
They are downloaded for you when the site is published, so the folder you upload stays small.

## Put HUSH online with GitHub Pages (recommended, nothing to install)

1. Make a free account at https://github.com and sign in.
2. Click **+** (top right) → **New repository**. Name it `hush`, set it to **Public**, and click **Create repository**.
3. On the new repository page, click **uploading an existing file**.
   Unzip `HUSH-site.zip` on your computer, open the `hush` folder, select **everything inside it**
   (including the `.github` folder) and drag it onto the page. Click **Commit changes**.
   - On Windows, hidden folders like `.github` may not show. If you can't see it, see "If the .github folder didn't upload" below.
4. Go to **Settings** → **Pages**. Under **Build and deployment → Source**, pick **GitHub Actions**.
5. Go to the **Actions** tab. You'll see **Publish HUSH** running (it downloads the textures and models; the first run takes a few minutes).
   When it has a green tick, your game is live at:

   `https://YOUR-USERNAME.github.io/hush/`

6. On your Quest, open that address in the Meta Quest Browser and press **Enter VR**.
   Send the same link to friends, type the same room code on the lobby terminal, and play together.

Every time you upload changed files, the site rebuilds by itself.

### If the .github folder didn't upload

In your repository click **Add file** → **Create new file**, type the name
`.github/workflows/deploy.yml`, paste in everything from the `deploy.yml` file in this folder,
and click **Commit changes**. Then do steps 4 and 5.

## Other ways to host it

**Netlify Drop** (drag and drop, no account needed to try it):
1. Install Python 3 from https://python.org (tick "Add Python to PATH").
2. Open a terminal in the `hush` folder and run `python tools/get_assets.py`. It downloads the assets into `assets/`.
3. Go to https://app.netlify.com/drop and drag the whole `hush` folder onto the page.

**Test on your own PC**: after step 2 above, run `python -m http.server 8000` in the `hush` folder and open
http://localhost:8000. (Opening `index.html` straight from the folder won't load the assets, because browsers block that.)

## Changing the look

`assets/manifest.json` lists every Poly Haven texture and model the game uses.
Browse https://polyhaven.com, swap an id for another one, and upload again.
The game decides where each one goes in `js/game.js` (look for `SURF`, `SWAP` and `DECOR`).

## Your own sounds

Put recordings in `assets/sounds`, named by what they are for:
`step0_…` hospital floors, `step1_…` school, `step2_…` drains, `step3_…` lobby carpet,
`slap_…` VR hand slaps, `splash_…` water. For example `step1_01.ogg`, `step1_02.ogg`.
Free CC0 footstep sounds: Kenney's "Impact Sounds" pack (https://kenney.nl/assets/impact-sounds).
Without them the game uses its own synthesised sounds.

## What's in the folder

| Path | What it is |
|---|---|
| `index.html` | The page |
| `css/style.css` | Menus and HUD |
| `js/game.js` | The game |
| `js/models.js` | The sculpted ape and creature models |
| `js/assets.js` | Loads the downloaded textures, models and sounds, then starts the game |
| `assets/manifest.json` | Which Poly Haven assets to download |
| `tools/get_assets.py` | Downloads them |
| `.github/workflows/deploy.yml` | Publishes the site on GitHub Pages |

## Credits

Textures and models: Poly Haven (polyhaven.com), CC0. Engine: three.js. Multiplayer: PeerJS.

## The lab lobby
The lobby is the hidden underground lab, modelled in Blender (Lobby.blend) and exported to `assets/extra/lobby.glb`.
`js/lobbydata.js` holds its floor/ceiling heights, collision boxes and plot positions. Rooms: spawn (terminal, sandbox portal),
wardrobe (down the stairs), containment with the monster statues (up the stairs), the lounge (chess, arm wrestling, snacks)
and the BioScience wing, where every player farms their own plot (saved on the device). Upload all of `js/` and `assets/extra/`.
