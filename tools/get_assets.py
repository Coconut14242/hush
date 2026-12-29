#!/usr/bin/env python3
"""Download the free CC0 textures and models HUSH uses from Poly Haven (https://polyhaven.com) into assets/.

Run it from the hush folder:   python tools/get_assets.py
It needs nothing but Python 3. Files already downloaded are skipped, so running it again is quick.
On GitHub Pages you don't need to run it yourself: the workflow in .github/workflows runs it on every upload.

Your own sound recordings go in assets/sounds, named <kind>_<anything>.ogg (or .mp3 / .wav):
  step0 = hospital floors, step1 = school, step2 = drains, step3 = lobby carpet, slap = VR hand slaps, splash = water
Run this script again afterwards so the game knows they're there.
Your own models (.glb) go in assets/extra. Tree models there are used on the Fields map automatically
(any file with tree, pine, oak, birch or fir in its name), e.g. from Kenney's free Nature Kit (kenney.nl).
"""
import json, os, sys, time, urllib.request

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ASSETS = os.path.join(ROOT, "assets")
HEADERS = {"User-Agent": "HUSH-browser-game-asset-fetch/1.0"}

def get(url):
    err = None
    for attempt in range(4):
        try:
            with urllib.request.urlopen(urllib.request.Request(url, headers=HEADERS), timeout=90) as r:
                return r.read()
        except Exception as e:
            err = e
            time.sleep(2 + attempt * 2)
    raise err

def save(url, path):
    if os.path.exists(path) and os.path.getsize(path) > 0:
        return
    os.makedirs(os.path.dirname(path), exist_ok=True)
    data = get(url)
    with open(path + ".part", "wb") as f:
        f.write(data)
    os.replace(path + ".part", path)

def main():
    with open(os.path.join(ASSETS, "manifest.json")) as f:
        man = json.load(f)
    res = man.get("resolution", "1k")
    out = {"textures": {}, "models": {}, "sounds": {}, "maxTris": man.get("maxTris", 40000)}

    for tid in man.get("textures", []):
        try:
            files = json.loads(get("https://api.polyhaven.com/files/" + tid))
            entry = {}
            for key, name in (("Diffuse", "diff"), ("nor_gl", "nor"), ("Rough", "rough"), ("arm", "arm")):
                try:
                    url = files[key][res]["jpg"]["url"]
                except (KeyError, TypeError):
                    continue
                fn = url.split("/")[-1]
                save(url, os.path.join(ASSETS, "textures", tid, fn))
                entry[name] = fn
            if "diff" in entry:
                out["textures"][tid] = entry
                print("texture  ok  ", tid)
            else:
                print("texture  --  ", tid, "(no colour map at", res + ")")
        except Exception as e:
            print("texture  --  ", tid, e)

    for mid in man.get("models", []):
        try:
            files = json.loads(get("https://api.polyhaven.com/files/" + mid))
            g = files["gltf"][res]["gltf"]
            main_file = g["url"].split("/")[-1]
            save(g["url"], os.path.join(ASSETS, "models", mid, main_file))
            for rel, info in g.get("include", {}).items():
                save(info["url"], os.path.join(ASSETS, "models", mid, *rel.split("/")))
            out["models"][mid] = main_file
            print("model    ok  ", mid)
        except Exception as e:
            print("model    --  ", mid, e)

    # free CC0 sound effects listed in the manifest: single files, or zips we pick matching files out of
    sounds_dir = os.path.join(ASSETS, "sounds")
    os.makedirs(sounds_dir, exist_ok=True)
    for entry in man.get("sounds", []):
        kind, url = entry["kind"], entry["url"]
        pick = [p.lower() for p in entry.get("pick", [])]
        limit = entry.get("max", 6)
        try:
            data = get(url)
            found = []
            exts = tuple(entry.get("ext", [".ogg", ".mp3", ".wav"]))
            skip = [p.lower() for p in entry.get("skip", [])]
            members = []  # (path, bytes)
            low_url = url.lower().split("?")[0]
            if low_url.endswith(".zip"):
                import io, zipfile
                with zipfile.ZipFile(io.BytesIO(data)) as z:
                    for n in sorted(z.namelist()):
                        members.append((n, (lambda n=n: z.read(n))))
                    members = [(n, r()) for n, r in members if n.lower().endswith(exts)]
            elif low_url.endswith(".7z"):
                # 7z packs: GitHub's build machines have the 7z tool
                import tempfile, subprocess
                with tempfile.TemporaryDirectory() as td:
                    arc = os.path.join(td, "pack.7z")
                    open(arc, "wb").write(data)
                    subprocess.run(["7z", "x", "-y", "-o" + os.path.join(td, "x"), arc], check=True, stdout=subprocess.DEVNULL)
                    for root, _, files in os.walk(os.path.join(td, "x")):
                        for fn in sorted(files):
                            if fn.lower().endswith(exts):
                                p = os.path.join(root, fn)
                                members.append((os.path.relpath(p, td), open(p, "rb").read()))
                    members.sort()
            else:
                found.append((os.path.splitext(url.split("?")[0])[1].lower() or ".ogg", data))
            for n, blob in members:
                low = n.lower().replace("\\", "/")
                if "__macosx" in low or any(k in low for k in skip):
                    continue
                if pick and not any(p in low for p in pick):
                    continue
                found.append((os.path.splitext(n)[1].lower(), blob))
            if len(found) > limit:  # spread the picks across the pack for variety
                step = len(found) / float(limit)
                found = [found[int(i * step)] for i in range(limit)]
            saved = 0
            for ext, blob in found[:limit]:
                tag = entry.get("tag") or "dl"
                i = 0
                while os.path.exists(os.path.join(sounds_dir, "%s_%s%d%s" % (kind, tag, i, ext))):
                    i += 1
                with open(os.path.join(sounds_dir, "%s_%s%d%s" % (kind, tag, i, ext)), "wb") as f:
                    f.write(blob)
                saved += 1
            print("sound    ok  " if saved else "sound    --  ", kind, saved, "from", url.split("/")[-1])
        except Exception as e:
            print("sound    --  ", kind, url.split("/")[-1], e)

    # your own models: any .glb/.gltf you put in assets/extra (sub-folders too), e.g. the trees from Kenney's free Nature Kit
    extra = os.path.join(ASSETS, "extra")
    if os.path.isdir(extra):
        for root, _, files in os.walk(extra):
            for fn in sorted(files):
                if fn.lower().endswith((".glb", ".gltf")):
                    rel = os.path.relpath(os.path.join(root, fn), ASSETS).replace(os.sep, "/")
                    out["models"]["x:" + os.path.splitext(fn)[0]] = rel
                    print("extra    ok  ", rel)

    sounds = os.path.join(ASSETS, "sounds")
    if os.path.isdir(sounds):
        for fn in sorted(os.listdir(sounds)):
            if fn.lower().endswith((".ogg", ".mp3", ".wav")) and "_" in fn:
                out["sounds"].setdefault(fn.split("_")[0], []).append(fn)

    with open(os.path.join(ASSETS, "available.json"), "w") as f:
        json.dump(out, f, indent=1)
    print("\nDone: %d textures, %d models, %d sound groups." % (len(out["textures"]), len(out["models"]), len(out["sounds"])))
    if not out["textures"] and not out["models"]:
        sys.exit("Nothing downloaded. Check your internet connection and try again.")

if __name__ == "__main__":
    main()
