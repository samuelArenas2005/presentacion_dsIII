"""Servidor local + sincronización en vivo por WebSocket para la presentación FleetOps.

Uso:
    python server.py          (usa el puerto libre desde 8765)
    python server.py 9000     (opcional: elegir un puerto específico)
"""
from __future__ import annotations

import json
import os
import socket
import sys
from pathlib import Path

import uvicorn
from fastapi import FastAPI, WebSocket, WebSocketDisconnect
from fastapi.responses import FileResponse
from fastapi.staticfiles import StaticFiles

ROOT = Path(__file__).resolve().parent
app = FastAPI(title="FleetOps Presentación Live Sync")

connections: set[WebSocket] = set()
last_state: dict = {
    "type": "state",
    "sceneIdx": 0,
    "beatIdx": 0,
    "totalScenes": 23,
    "totalBeats": 1,
    "sceneNum": "01",
    "sceneTitle": "FleetOps — Telemetría y Rutas",
    "scenes": [],
}


async def broadcast(payload: dict, exclude: WebSocket | None = None) -> None:
    msg = json.dumps(payload, ensure_ascii=False)
    dead: list[WebSocket] = []
    for ws in list(connections):
        if ws is exclude:
            continue
        try:
            await ws.send_text(msg)
        except Exception:
            dead.append(ws)
    for ws in dead:
        connections.discard(ws)


@app.websocket("/ws")
async def websocket_endpoint(ws: WebSocket) -> None:
    await ws.accept()
    connections.add(ws)
    try:
        # Enviar el estado actual al recién conectado
        await ws.send_text(json.dumps({**last_state, "clients": len(connections)}, ensure_ascii=False))
        await broadcast({"type": "clients", "clients": len(connections)})

        while True:
            raw = await ws.receive_text()
            data = json.loads(raw)
            msg_type = data.get("type")

            if msg_type == "state":
                last_state.update(data)
                await broadcast({**last_state, "clients": len(connections)}, exclude=ws)
            elif msg_type in ("cmd", "lb", "ui"):
                # Reenvía comandos, lightbox (abrir/zoom/mover/cerrar) y clics interactivos en vivo
                await broadcast(data, exclude=ws)
    except WebSocketDisconnect:
        pass
    except Exception:
        pass
    finally:
        connections.discard(ws)
        await broadcast({"type": "clients", "clients": len(connections)})


@app.get("/")
async def serve_index() -> FileResponse:
    return FileResponse(ROOT / "index.html")


@app.get("/remote.html")
async def serve_remote() -> FileResponse:
    return FileResponse(ROOT / "remote.html")


# Servir el resto de archivos estáticos (css, js, assets, vendor)
app.mount("/", StaticFiles(directory=str(ROOT), html=True), name="static")


def get_local_ip() -> str:
    try:
        s = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)
        s.connect(("8.8.8.8", 80))
        ip = s.getsockname()[0]
        s.close()
        return ip
    except Exception:
        return "127.0.0.1"


def find_free_port(preferred: int = 8765) -> int:
    for candidate in range(preferred, preferred + 50):
        with socket.socket(socket.AF_INET, socket.SOCK_STREAM) as s:
            try:
                s.bind(("0.0.0.0", candidate))
                return candidate
            except OSError:
                continue
    with socket.socket(socket.AF_INET, socket.SOCK_STREAM) as s:
        s.bind(("0.0.0.0", 0))
        return int(s.getsockname()[1])


if __name__ == "__main__":
    preferred = int(sys.argv[1]) if len(sys.argv) > 1 else int(os.environ.get("PORT", "8765"))
    port = find_free_port(preferred)
    ip = get_local_ip()
    print("\n" + "=" * 68)
    print("  FleetOps · Servidor de Presentación Sincronizada (Grupo 06)")
    print("=" * 68)
    if port != preferred:
        print(f"  [Aviso] El puerto {preferred} estaba ocupado; usando puerto {port}.")
    print(f"  Pantalla principal (tú):  http://localhost:{port}")
    print(f"  Mismo Wi-Fi (salón):      http://{ip}:{port}  (o /remote.html)")
    print(f"  Diferentes casas (top):   cloudflared tunnel --url http://127.0.0.1:{port}")
    print(f"  Diferentes casas (alt):   ssh -p 443 -R0:127.0.0.1:{port} a.pinggy.io")
    print("=" * 68 + "\n")
    uvicorn.run(app, host="0.0.0.0", port=port, log_level="warning")
