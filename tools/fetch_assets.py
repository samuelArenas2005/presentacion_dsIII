"""Descarga los recursos oficiales (logos, iconos, fuentes, GSAP) para que la
presentación funcione 100 % sin conexión el día del evento.

Uso:  python tools/fetch_assets.py
"""
import json
import pathlib
import urllib.request

ROOT = pathlib.Path(__file__).resolve().parent.parent
LOGOS = ROOT / "assets" / "logos"
FONTS = ROOT / "assets" / "fonts"
VENDOR = ROOT / "vendor"
for d in (LOGOS, FONTS, VENDOR):
    d.mkdir(parents=True, exist_ok=True)

DEV = "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/"
RAW = "https://raw.githubusercontent.com/devicons/devicon/master/icons/"
SI = "https://cdn.simpleicons.org/"

# nombre -> lista de URLs candidatas (la primera que responda gana)
LOGO_SOURCES = {
    "react": [DEV + "react/react-original.svg"],
    "typescript": [DEV + "typescript/typescript-original.svg"],
    "vite": [DEV + "vitejs/vitejs-original.svg", SI + "vite"],
    "tailwind": [DEV + "tailwindcss/tailwindcss-original.svg"],
    "supabase": [DEV + "supabase/supabase-original.svg", SI + "supabase"],
    "fastapi": [DEV + "fastapi/fastapi-original.svg", SI + "fastapi"],
    "python": [DEV + "python/python-original.svg"],
    "rabbitmq": [DEV + "rabbitmq/rabbitmq-original.svg", SI + "rabbitmq"],
    "postgresql": [DEV + "postgresql/postgresql-original.svg"],
    "docker": [DEV + "docker/docker-original.svg"],
    "aws": [RAW + "amazonwebservices/amazonwebservices-original-wordmark.svg", RAW + "amazonwebservices/amazonwebservices-plain-wordmark.svg", SI + "amazonwebservices", SI + "amazonaws",
            DEV + "amazonwebservices/amazonwebservices-plain-wordmark.svg"],
    "githubactions": [DEV + "githubactions/githubactions-original.svg", SI + "githubactions"],
    "github": [DEV + "github/github-original.svg", SI + "github"],
    "sqlalchemy": [DEV + "sqlalchemy/sqlalchemy-original.svg", SI + "sqlalchemy"],
    "pytest": [DEV + "pytest/pytest-original.svg", SI + "pytest"],
    "axios": [DEV + "axios/axios-plain.svg", SI + "axios"],
    "framer": [RAW + "framermotion/framermotion-original.svg", SI + "framer"],
    "playwright": [DEV + "playwright/playwright-original.svg"],
    "jest": [DEV + "jest/jest-plain.svg", SI + "jest"],
    "nvidia": [SI + "nvidia"],
    "anthropic": [SI + "anthropic"],
    "claude": [SI + "claude"],
    "langchain": [SI + "langchain"],
    "langgraph": [SI + "langgraph", SI + "langchain"],
    "caddy": [SI + "caddy"],
    "pydantic": [SI + "pydantic"],
    "uv": [SI + "uv"],
    "ruff": [SI + "ruff"],
    "jwt": [SI + "jsonwebtokens"],
    "amazonec2": [RAW + "amazonwebservices/amazonwebservices-original-wordmark.svg", DEV + "amazonwebservices/amazonwebservices-original-wordmark.svg"],
    "reactrouter": [SI + "reactrouter"],
    "pdf": [SI + "adobeacrobat", SI + "adobe"],
    "letsencrypt": [SI + "letsencrypt"],
    "openapi": [SI + "openapiinitiative"],
    "alembic": [SI + "python"],
    "googlechrome": [SI + "googlechrome"],
    "excel": [RAW + "excel/excel-original.svg", DEV + "excel/excel-original.svg"],
}

LUCIDE = "https://unpkg.com/lucide-static@0.468.0/icons/"
LUCIDE_ICONS = [
    "file-text", "file-json", "file-search", "file-check", "file-spreadsheet", "lock", "lock-open",
    "user", "users", "shield", "shield-check", "shield-alert", "database", "cpu", "check",
    "circle-check", "x", "circle-x", "triangle-alert", "octagon-alert", "search", "eye",
    "message-square", "message-circle", "clock", "server", "globe", "key-round", "zap",
    "refresh-cw", "layers", "cloud-upload", "download", "send", "inbox", "list-checks",
    "scan-line", "scissors", "filter", "sparkles", "map-pin", "gauge", "target", "scale",
    "quote", "gavel", "flag", "rotate-ccw", "power", "skull", "hard-drive", "network",
    "container", "git-branch", "git-merge", "git-pull-request", "package", "rocket",
    "heart-pulse", "monitor", "mouse-pointer-click", "hash", "fingerprint", "copy",
    "pen-line", "table", "workflow", "boxes", "activity", "timer", "badge-check", "ban",
    "circle-help", "award", "slash", "cloud", "terminal", "code-xml",
    "folder-tree", "puzzle", "toggle-right", "radio", "save", "repeat", "box", "grid-3x3",
    "arrow-right", "move-right", "mail", "brain", "binary", "scan-text", "lightbulb",
    "wallet", "coins", "calendar-clock", "list-tree", "component", "plug", "link",
    "layout-dashboard", "panel-right", "bell", "log-in", "badge-alert", "file-x", "ruler",
]

FONT_SOURCES = {
    "montserrat-var.woff2": [
        "https://cdn.jsdelivr.net/fontsource/fonts/montserrat:vf@latest/latin-wght-normal.woff2",
    ],
    "jetbrains-mono-var.woff2": [
        "https://cdn.jsdelivr.net/fontsource/fonts/jetbrains-mono:vf@latest/latin-wght-normal.woff2",
    ],
}

VENDOR_SOURCES = {
    "gsap.min.js": ["https://cdn.jsdelivr.net/npm/gsap@3.13.0/dist/gsap.min.js"],
    "MotionPathPlugin.min.js": ["https://cdn.jsdelivr.net/npm/gsap@3.13.0/dist/MotionPathPlugin.min.js"],
}


def get(url: str) -> bytes:
    req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0"})
    with urllib.request.urlopen(req, timeout=30) as r:
        return r.read()


def fetch_first(urls, dest: pathlib.Path) -> str | None:
    for u in urls:
        try:
            data = get(u)
            if len(data) < 60:
                continue
            dest.write_bytes(data)
            return u
        except Exception as exc:  # noqa: BLE001
            print("   fallo", u, exc)
    return None


report = {}
for name, urls in LOGO_SOURCES.items():
    ok = fetch_first(urls, LOGOS / f"{name}.svg")
    report[name] = ok
    print(("OK  " if ok else "MISS"), name, ok or "")

lucide = {}
for name in LUCIDE_ICONS:
    try:
        svg = get(LUCIDE + name + ".svg").decode("utf-8")
        # quedarse con el contenido interno del <svg>
        inner = svg[svg.index(">", svg.index("<svg")) + 1: svg.rindex("</svg>")].strip()
        inner = "".join(line.strip() for line in inner.splitlines())
        lucide[name] = inner
    except Exception as exc:  # noqa: BLE001
        print("MISS lucide", name, exc)

(ROOT / "js").mkdir(exist_ok=True)
(ROOT / "js" / "icons.data.js").write_text(
    "/* Iconos Lucide (ISC) embebidos para uso sin conexión. Generado por tools/fetch_assets.py */\n"
    "window.LUCIDE = " + json.dumps(lucide, ensure_ascii=False, indent=0) + ";\n",
    encoding="utf-8",
)
print("lucide:", len(lucide), "/", len(LUCIDE_ICONS))

for name, urls in FONT_SOURCES.items():
    print("font", name, fetch_first(urls, FONTS / name))
for name, urls in VENDOR_SOURCES.items():
    print("vendor", name, fetch_first(urls, VENDOR / name))

