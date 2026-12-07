"""
Laver alle billederne fra BILLED-PROMPTS.md med MOSS-Image i din lokale ComfyUI.
workflow_api.json er tilpasset: ingen prompt-forbedrer, prompten skrives direkte i "Positive Prompt".

Brug (fra projektmappen, mens ComfyUI kører):
    python lav_billeder.py workflow_api.json

Valgfrit:
    --prompts  sti til BILLED-PROMPTS.md          (standard: BILLED-PROMPTS.md)
    --out      mappe originalerne gemmes i         (standard: tools/art/originaler)
    --spil     mappe til de komprimerede JPG'er    (standard: assets/art/egne)
               Spillet bruger JPG'erne. Uden Pillow gemmes kun originalen;
               kør så tools/art/komprimer.py bagefter.
    --only     kun bestemte numre, fx 1,4,10-12    (standard: alle)
    --seed     start-seed                          (standard: 1234)
    --width / --height                             (standard: 1344 x 768, ca. 16:9)
    --url      ComfyUI-adresse                     (standard: http://127.0.0.1:8188)
    --overwrite  lav billedet igen, selvom filen findes

Kræver Python 3, og Pillow til komprimeringen (pip install pillow).
"""

import argparse
import copy
import json
import re
import sys
import time
import urllib.parse
import urllib.request
import uuid
from pathlib import Path

# Komprimeringen deles med tools/art/komprimer.py (kræver Pillow)
sys.path.insert(0, str(Path(__file__).resolve().parent / "tools" / "art"))
try:
    from komprimer import komprimer
except ImportError:
    komprimer = None

# Tilføjes til hver prompt. Kun stil og teknik – intet indhold (ingen himmel, vand, lys),
# så det ikke blander sig med det, scenen selv beskriver.
STYLE_EXTRA = (
    " A single continuous hand-painted 1950s retro-futuristic illustration in gouache and oil on board, painterly and stylized, not photorealistic, "
    "visible brush strokes, muted dusty palette of faded advertising colors with rust browns and sickly green accents, "
    "chrome and enamel highlights, dramatic cinematic composition. Wide 16:9 format, one unbroken image."
)

NEGATIVE = (
    "text, letters, words, watermark, signature, logo, frame, border, "
    "photograph, photo, 3d render, cgi, video game screenshot, book spread, magazine page, two-page spread, center fold, crease, gutter, seam down the middle, split image, diptych, anime, cartoon, blurry, lowres, deformed, extra limbs"
)

WATER_WORDS = r"\bwater\b|river|sea\b|lake|swamp|bog|ocean|underwater|ferry|harbor|harbour|ship|pier|waterfall|reflect|sewer|cove|quay|wades"
NIGHT_WORDS = r"\bmoon\b|moonlight|night|dusk|twilight|stars\b|northern lights|aurora"
DAY_WORDS = r"\bsun\b|sunset|sunrise|sunbeam|sunlight|daylight|afternoon|morning"


def scene_negative(prompt):
    """Ekstra negative ord pr. billede, så fx natscener ikke får en sol, og stuer ikke får en sø."""
    p = prompt.lower()
    extra = []
    if not re.search(WATER_WORDS, p):
        extra.append("lake, river, sea, water, reflections in water")
    has_night = re.search(NIGHT_WORDS, p)
    has_day = re.search(DAY_WORDS, p)
    if has_night and not has_day:
        extra.append("sun, sunset, sunrise, daylight, sun and moon together")
    if has_day and not has_night:
        extra.append("moon, crescent moon, sun and moon together")
    return NEGATIVE + (", " + ", ".join(extra) if extra else "")

HEADING = re.compile(r"^###\s+(\d+)\.\s+`([^`]+)`", re.MULTILINE)


def parse_prompts(md_text):
    """Returnerer [(nummer, filnavn, prompt)] i den rækkefølge de står i filen."""
    items = []
    matches = list(HEADING.finditer(md_text))
    for i, m in enumerate(matches):
        end = matches[i + 1].start() if i + 1 < len(matches) else len(md_text)
        block = md_text[m.end():end]
        code = re.search(r"```[^\n]*\n(.*?)```", block, re.DOTALL)
        if not code:
            continue
        items.append((int(m.group(1)), m.group(2).strip(), code.group(1).strip()))
    return items


def parse_only(spec):
    if not spec:
        return None
    wanted = set()
    for part in spec.split(","):
        part = part.strip()
        if "-" in part:
            a, b = part.split("-", 1)
            wanted.update(range(int(a), int(b) + 1))
        elif part:
            wanted.add(int(part))
    return wanted


def find_text_nodes(wf):
    """Find positiv og negativ tekst-node ved at følge samplerens 'positive'/'negative'-input."""
    def resolve(ref, seen=None):
        # Gå baglæns gennem fx ConditioningZeroOut, indtil vi rammer en node med 'text'.
        seen = seen or set()
        if not (isinstance(ref, list) and ref and str(ref[0]) in wf):
            return None
        nid = str(ref[0])
        if nid in seen:
            return None
        seen.add(nid)
        inputs = wf[nid].get("inputs", {})
        if isinstance(inputs.get("text"), str) or "text" in inputs:
            return nid
        for v in inputs.values():
            r = resolve(v, seen)
            if r:
                return r
        return None

    pos = neg = None
    for node in wf.values():
        inputs = node.get("inputs", {})
        if "positive" in inputs and pos is None:
            pos = resolve(inputs["positive"])
        if "negative" in inputs and neg is None:
            neg = resolve(inputs["negative"])
    if pos is None:  # nødløsning: første node med et tekstfelt
        for nid, node in wf.items():
            if "TextEncode" in node.get("class_type", "") and "text" in node.get("inputs", {}):
                pos = nid
                break
    return pos, neg


def patch_workflow(base, prompt, seed, width, height, prefix, negative=NEGATIVE):
    wf = copy.deepcopy(base)
    pos, neg = find_text_nodes(wf)
    if pos is None:
        raise SystemExit("Kunne ikke finde prompt-noden i workflowet.")
    wf[pos]["inputs"]["text"] = prompt
    if neg and neg != pos and isinstance(wf[neg]["inputs"].get("text"), str):
        wf[neg]["inputs"]["text"] = negative

    found_save = False
    for node in wf.values():
        inputs = node.get("inputs", {})
        for key in ("seed", "noise_seed"):
            if key in inputs and not isinstance(inputs[key], list):
                inputs[key] = seed
        if "width" in inputs and "height" in inputs and "Latent" in node.get("class_type", ""):
            inputs["width"], inputs["height"] = width, height
        if node.get("class_type") == "SaveImage":
            inputs["filename_prefix"] = prefix
            found_save = True
    if not found_save:
        raise SystemExit("Workflowet har ingen 'Save Image'-node.")
    return wf


def http_json(url, data=None):
    body = json.dumps(data).encode() if data is not None else None
    req = urllib.request.Request(url, data=body, headers={"Content-Type": "application/json"})
    with urllib.request.urlopen(req, timeout=60) as r:
        return json.loads(r.read())


def generate(base_url, wf):
    client_id = str(uuid.uuid4())
    res = http_json(f"{base_url}/prompt", {"prompt": wf, "client_id": client_id})
    if "error" in res:
        raise RuntimeError(json.dumps(res, indent=2, ensure_ascii=False))
    pid = res["prompt_id"]
    while True:
        time.sleep(2)
        hist = http_json(f"{base_url}/history/{pid}")
        if pid not in hist:
            continue
        entry = hist[pid]
        status = entry.get("status", {})
        if status.get("status_str") == "error":
            raise RuntimeError(json.dumps(status.get("messages", []), ensure_ascii=False)[:2000])
        for out in entry.get("outputs", {}).values():
            for img in out.get("images", []):
                if img.get("type") == "output":
                    q = urllib.parse.urlencode(
                        {"filename": img["filename"], "subfolder": img.get("subfolder", ""), "type": "output"}
                    )
                    with urllib.request.urlopen(f"{base_url}/view?{q}", timeout=120) as r:
                        return r.read()
        if status.get("completed"):
            raise RuntimeError("ComfyUI blev færdig uden at gemme et billede.")


def main():
    ap = argparse.ArgumentParser(description="Lav billeder fra BILLED-PROMPTS.md med ComfyUI")
    ap.add_argument("workflow", help="Workflow eksporteret med 'Export (API)'")
    ap.add_argument("--prompts", default="BILLED-PROMPTS.md")
    ap.add_argument("--out", default="tools/art/originaler")
    ap.add_argument("--spil", default="assets/art/egne")
    ap.add_argument("--only", default="")
    ap.add_argument("--seed", type=int, default=1234)
    ap.add_argument("--width", type=int, default=1344)
    ap.add_argument("--height", type=int, default=768)
    ap.add_argument("--url", default="http://127.0.0.1:8188")
    ap.add_argument("--overwrite", action="store_true")
    ap.add_argument("--dry-run", action="store_true", help="Vis hvad der ville ske, uden at generere")
    args = ap.parse_args()
    try:
        sys.stdout.reconfigure(encoding="utf-8", errors="replace")
    except Exception:
        pass

    base = json.loads(Path(args.workflow).read_text(encoding="utf-8"))
    if "nodes" in base and "links" in base:
        sys.exit("Det er et almindeligt workflow. Brug 'Export (API)' i ComfyUI i stedet.")

    items = parse_prompts(Path(args.prompts).read_text(encoding="utf-8"))
    wanted = parse_only(args.only)
    if wanted:
        items = [it for it in items if it[0] in wanted]

    out_dir = Path(args.out)
    out_dir.mkdir(parents=True, exist_ok=True)
    base_url = args.url.rstrip("/")

    print(f"{len(items)} billeder i køen -> {out_dir}")
    done = 0
    for n, filename, prompt in items:
        stem = Path(filename).stem
        target = out_dir / f"{stem}.png"
        if not args.overwrite and any((out_dir / f"{stem}{ext}").exists() for ext in (".png", ".jpg", ".jpeg")):
            print(f"[{n:>2}] {stem}: findes allerede, springer over")
            continue
        wf = patch_workflow(base, prompt + STYLE_EXTRA, args.seed + n, args.width, args.height,
                            f"reganvest/{stem}", scene_negative(prompt))
        if args.dry_run:
            print(f"[{n:>2}] {stem}: klar ({len(prompt)} tegn)")
            continue
        t0 = time.time()
        print(f"[{n:>2}] {stem}: genererer ...", end="", flush=True)
        try:
            data = generate(base_url, wf)
        except Exception as e:  # fortsæt med de næste, hvis ét fejler
            print(f" FEJL\n      {e}")
            continue
        target.write_bytes(data)
        done += 1
        print(f" gemt ({time.time() - t0:.0f} s)", end="")
        if komprimer:
            spil_dir = Path(args.spil)
            spil_dir.mkdir(parents=True, exist_ok=True)
            komprimer(target, spil_dir / f"{stem}.jpg")
            print(f" -> {spil_dir / (stem + '.jpg')}")
        else:
            print("  (Pillow mangler: kør tools/art/komprimer.py bagefter)")
    print(f"Færdig: {done} nye billeder.")


if __name__ == "__main__":
    main()