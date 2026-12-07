"""Gør billederne små, så spillet loader hurtigt.

Originalerne (store PNG'er fra ComfyUI) ligger i tools/art/originaler/.
De komprimerede versioner (1200 px brede, JPEG kvalitet 82) skrives til
assets/art/egne/, og det er dem, spillet bruger. Scriptet arbejder altid ud
fra originalerne, så kvaliteten falder ikke af at køre det flere gange.

lav_billeder.py gør det samme automatisk for hvert nyt billede, så du skal kun
køre dette script, hvis du lægger originaler ind i hånden eller ændrer
BREDDE/KVALITET.

Kræver Pillow (én gang):  pip install pillow
Kør fra projektmappen:    python tools/art/komprimer.py
"""
import os
import shutil
import sys

try:
    sys.stdout.reconfigure(encoding="utf-8")
except Exception:
    pass
try:
    from PIL import Image
except ImportError:
    sys.exit("Pillow mangler – installér det med:  pip install pillow")

HER = os.path.dirname(os.path.abspath(__file__))
ROD = os.path.normpath(os.path.join(HER, "..", ".."))
EGNE = os.path.join(ROD, "assets", "art", "egne")
ORIG = os.path.join(HER, "originaler")
BREDDE = 1200
KVALITET = 82
ENDELSER = (".jpg", ".jpeg", ".png", ".webp")


def komprimer(kilde, maal):
    """Skalér et billede ned til BREDDE og gem det som JPEG."""
    with Image.open(kilde) as img:
        img = img.convert("RGB")
        if img.width > BREDDE:
            img = img.resize((BREDDE, round(img.height * BREDDE / img.width)), Image.LANCZOS)
        img.save(maal, "JPEG", quality=KVALITET, optimize=True, progressive=True)


def main():
    os.makedirs(ORIG, exist_ok=True)
    os.makedirs(EGNE, exist_ok=True)

    # Store billeder, der ligger direkte i egne/ (fx lagt ind i hånden), flyttes til originaler/
    for fil in os.listdir(EGNE):
        navn, ext = os.path.splitext(fil)
        if ext.lower() in (".png", ".webp") and not os.path.exists(os.path.join(ORIG, fil)):
            shutil.move(os.path.join(EGNE, fil), os.path.join(ORIG, fil))

    foer = efter = antal = 0
    for fil in sorted(os.listdir(ORIG)):
        navn, ext = os.path.splitext(fil)
        if ext.lower() not in ENDELSER:
            continue
        for gammel in os.listdir(EGNE):  # kun én fil pr. billede i egne/
            if os.path.splitext(gammel)[0] == navn and not gammel.endswith(".jpg"):
                os.remove(os.path.join(EGNE, gammel))
        maal = os.path.join(EGNE, navn + ".jpg")
        komprimer(os.path.join(ORIG, fil), maal)
        foer += os.path.getsize(os.path.join(ORIG, fil))
        efter += os.path.getsize(maal)
        antal += 1

    print(f"{antal} billeder komprimeret: {foer / 1e6:.1f} MB -> {efter / 1e6:.1f} MB")


if __name__ == "__main__":
    main()
