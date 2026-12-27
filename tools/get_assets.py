#!/usr/bin/env python3
"""Download the free CC0 textures and models HUSH uses from Poly Haven (https://polyhaven.com) into assets/.

Run it from the hush folder:   python tools/get_assets.py
It needs nothing but Python 3. Files already downloaded are skipped, so running it again is quick.
On GitHub Pages you don't need to run it yourself: the workflow in .github/workflows runs it on every upload.

Your own sound recordings go in assets/sounds, named <kind>_<anything>.ogg (or .mp3 / .wav):
  step0 = hospital floors, step1 = school, step2 = drains, step3 = lobby carpet, slap = VR hand slaps, splash = water
Run this script again afterwards so the game knows they're there.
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
