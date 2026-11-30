# Trouve les images sans texte alternatif sur une page et les renvoie (encodées) pour les montrer.
import base64, json, sys, urllib.request
from html.parser import HTMLParser
from urllib.parse import urljoin

PAGE = sys.argv[1] if len(sys.argv) > 1 else "https://vip-lift.com/nos-services/"
UA = {"User-Agent": "Mozilla/5.0 (VIP Lift audit)"}

def get(url):
    return urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=30).read()

class P(HTMLParser):
    def __init__(self):
        super().__init__(); self.imgs = []
    def handle_starttag(self, tag, attrs):
        if tag != "img": return
        a = dict(attrs)
        src = a.get("data-src") or a.get("data-lazy-src") or a.get("src") or ""
        alt = a.get("alt")
        if alt is None or not alt.strip():
            self.imgs.append({"src": urljoin(PAGE, src), "alt": alt, "classe": a.get("class", ""), "taille": f'{a.get("width","?")}x{a.get("height","?")}'})

p = P(); p.feed(get(PAGE).decode("utf-8", "replace"))
out = {"page": PAGE, "images_sans_alt": []}
for im in p.imgs:
    try:
        data = get(im["src"]) if im["src"].startswith("http") else b""
        im["octets"] = len(data)
        if 0 < len(data) < 3_000_000: im["base64"] = base64.b64encode(data).decode()
    except Exception as e:
        im["erreur"] = str(e)
    out["images_sans_alt"].append(im)
print(json.dumps(out, ensure_ascii=False))
