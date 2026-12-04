"""
BrainQuest Backend Server (Zero-dependency Python 3 + SQLite)
Handles user registration, email/password login, persistent account IDs,
session cookies, quiz attempt history, and static file serving.
"""

from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from http.cookies import SimpleCookie
from pathlib import Path
from datetime import datetime, timezone
import hashlib
import hmac
import json
import os
import secrets
import sqlite3
import urllib.parse

BASE_DIR = Path(__file__).resolve().parent
DB_PATH = BASE_DIR / "brainquest.db"
PORT = int(os.environ.get("PORT", "8000"))
SESSION_COOKIE = "bq_session"


def get_db() -> sqlite3.Connection:
    conn = sqlite3.connect(DB_PATH, check_same_thread=False)
    conn.row_factory = sqlite3.Row
    conn.execute("PRAGMA journal_mode=WAL;")
    return conn


def init_db() -> None:
    with get_db() as conn:
        conn.executescript(
            """
            CREATE TABLE IF NOT EXISTS users (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                account_id TEXT UNIQUE NOT NULL,
                name TEXT NOT NULL,
                email TEXT UNIQUE NOT NULL,
                password_hash TEXT NOT NULL,
                salt TEXT NOT NULL,
                created_at TEXT NOT NULL
            );

            CREATE TABLE IF NOT EXISTS sessions (
                token TEXT PRIMARY KEY,
                user_id INTEGER NOT NULL,
                created_at TEXT NOT NULL,
                FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
            );

            CREATE TABLE IF NOT EXISTS attempts (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                user_id INTEGER NOT NULL,
                track_id TEXT NOT NULL,
                track_title TEXT NOT NULL,
                tier TEXT NOT NULL,
                correct INTEGER NOT NULL,
                wrong INTEGER NOT NULL,
                skipped INTEGER NOT NULL DEFAULT 0,
                total INTEGER NOT NULL,
                percent INTEGER NOT NULL,
                tier_breakdown_json TEXT NOT NULL,
                created_at TEXT NOT NULL,
                FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
            );
            """
        )


def hash_password(password: str, salt_hex: str) -> str:
    salt_bytes = bytes.fromhex(salt_hex)
    dk = hashlib.pbkdf2_hmac("sha256", password.encode("utf-8"), salt_bytes, 120_000)
    return dk.hex()


def generate_account_id() -> str:
    return f"BQ-{secrets.token_hex(3).upper()}"


def build_analytics_for_user(conn: sqlite3.Connection, user_id: int) -> dict:
    rows = conn.execute(
        """
        SELECT track_id, track_title, tier, correct, wrong, skipped, total, percent, tier_breakdown_json, created_at
        FROM attempts
        WHERE user_id = ?
        ORDER BY id ASC
        """,
        (user_id,),
    ).fetchall()

    attempts = []
    tier_stats = {}
    for row in rows:
        breakdown = json.loads(row["tier_breakdown_json"] or "{}")
        for tier_name, counts in breakdown.items():
            if tier_name not in tier_stats:
                tier_stats[tier_name] = {"correct": 0, "total": 0}
            tier_stats[tier_name]["correct"] += int(counts.get("correct", 0))
            tier_stats[tier_name]["total"] += int(counts.get("total", 0))

        attempts.append(
            {
                "trackId": row["track_id"],
                "trackTitle": row["track_title"],
                "tier": row["tier"],
                "correct": row["correct"],
                "wrong": row["wrong"],
                "skipped": row["skipped"],
                "total": row["total"],
                "percent": row["percent"],
                "createdAt": row["created_at"],
            }
        )

    return {"attempts": attempts, "tierStats": tier_stats}


class BrainQuestHandler(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(BASE_DIR), **kwargs)

    def log_message(self, format, *args):
        # Clean concise server logs
        print(f"[BrainQuest] {self.address_string()} - {format % args}")

    def _send_json(self, status: int, payload: dict, headers: dict | None = None) -> None:
        body = json.dumps(payload).encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.send_header("X-Content-Type-Options", "nosniff")
        if headers:
            for k, v in headers.items():
                self.send_header(k, v)
        self.end_headers()
        self.wfile.write(body)

    def _read_json(self) -> dict | None:
        try:
            length = int(self.headers.get("Content-Length", "0"))
            raw = self.rfile.read(length) if length > 0 else b"{}"
            return json.loads(raw.decode("utf-8"))
        except (ValueError, json.JSONDecodeError):
            return None

    def _get_session_token(self) -> str | None:
        cookie_header = self.headers.get("Cookie")
        if cookie_header:
            cookie = SimpleCookie()
            cookie.load(cookie_header)
            if SESSION_COOKIE in cookie:
                return cookie[SESSION_COOKIE].value
        auth = self.headers.get("Authorization", "")
        if auth.startswith("Bearer "):
            return auth[7:].strip()
        return None

    def _get_current_user(self, conn: sqlite3.Connection):
        token = self._get_session_token()
        if not token:
            return None, None
        row = conn.execute(
            """
            SELECT u.id, u.account_id, u.name, u.email, u.created_at
            FROM sessions s
            JOIN users u ON u.id = s.user_id
            WHERE s.token = ?
            """,
            (token,),
        ).fetchone()
        return row, token

    def do_GET(self):
        parsed = urllib.parse.urlparse(self.path)
        if parsed.path == "/api/me":
            with get_db() as conn:
                user, _ = self._get_current_user(conn)
                if not user:
                    self._send_json(401, {"error": "Not authenticated"})
                    return
                analytics = build_analytics_for_user(conn, user["id"])
                self._send_json(
                    200,
                    {
                        "user": {
                            "accountId": user["account_id"],
                            "name": user["name"],
                            "email": user["email"],
                            "createdAt": user["created_at"],
                        },
                        "analytics": analytics,
                    },
                )
            return

        if parsed.path == "/api/health":
            self._send_json(200, {"status": "ok", "service": "BrainQuest"})
            return

        super().do_GET()

    def do_POST(self):
        parsed = urllib.parse.urlparse(self.path)

        if parsed.path == "/api/register":
            data = self._read_json()
            if data is None:
                self._send_json(400, {"error": "Invalid JSON payload"})
                return

            name = str(data.get("name", "")).strip()
            email = str(data.get("email", "")).strip().lower()
            password = str(data.get("password", ""))

            if len(name) < 2:
                self._send_json(400, {"error": "Please enter your name (at least 2 characters)."})
                return
            if "@" not in email or "." not in email.split("@")[-1]:
                self._send_json(400, {"error": "Please enter a valid email address."})
                return
            if len(password) < 6:
                self._send_json(400, {"error": "Password must be at least 6 characters."})
                return

            now = datetime.now(timezone.utc).isoformat()
            salt = secrets.token_hex(16)
            pw_hash = hash_password(password, salt)
            account_id = generate_account_id()

            with get_db() as conn:
                existing = conn.execute("SELECT id FROM users WHERE email = ?", (email,)).fetchone()
                if existing:
                    self._send_json(409, {"error": "An account with this email already exists. Please log in instead."})
                    return

                cur = conn.execute(
                    """
                    INSERT INTO users (account_id, name, email, password_hash, salt, created_at)
                    VALUES (?, ?, ?, ?, ?, ?)
                    """,
                    (account_id, name, email, pw_hash, salt, now),
                )
                user_id = cur.lastrowid
                token = secrets.token_urlsafe(32)
                conn.execute(
                    "INSERT INTO sessions (token, user_id, created_at) VALUES (?, ?, ?)",
                    (token, user_id, now),
                )
                conn.commit()

                self._send_json(
                    201,
                    {
                        "user": {
                            "accountId": account_id,
                            "name": name,
                            "email": email,
                            "createdAt": now,
                        },
                        "analytics": build_analytics_for_user(conn, user_id),
                    },
                    headers={
                        "Set-Cookie": f"{SESSION_COOKIE}={token}; HttpOnly; SameSite=Lax; Path=/; Max-Age=2592000"
                    },
                )
            return

        if parsed.path == "/api/login":
            data = self._read_json()
            if data is None:
                self._send_json(400, {"error": "Invalid JSON payload"})
                return

            email = str(data.get("email", "")).strip().lower()
            password = str(data.get("password", ""))

            with get_db() as conn:
                user = conn.execute(
                    "SELECT id, account_id, name, email, password_hash, salt, created_at FROM users WHERE email = ?",
                    (email,),
                ).fetchone()

                if not user:
                    self._send_json(
                        404,
                        {"error": "No account found for this email. Switch to Create Account to register."},
                    )
                    return

                computed = hash_password(password, user["salt"])
                if not hmac.compare_digest(computed, user["password_hash"]):
                    self._send_json(401, {"error": "Incorrect password. Please try again."})
                    return

                token = secrets.token_urlsafe(32)
                now = datetime.now(timezone.utc).isoformat()
                conn.execute(
                    "INSERT INTO sessions (token, user_id, created_at) VALUES (?, ?, ?)",
                    (token, user["id"], now),
                )
                conn.commit()

                analytics = build_analytics_for_user(conn, user["id"])
                self._send_json(
                    200,
                    {
                        "user": {
                            "accountId": user["account_id"],
                            "name": user["name"],
                            "email": user["email"],
                            "createdAt": user["created_at"],
                        },
                        "analytics": analytics,
                    },
                    headers={
                        "Set-Cookie": f"{SESSION_COOKIE}={token}; HttpOnly; SameSite=Lax; Path=/; Max-Age=2592000"
                    },
                )
            return

        if parsed.path == "/api/logout":
            with get_db() as conn:
                _, token = self._get_current_user(conn)
                if token:
                    conn.execute("DELETE FROM sessions WHERE token = ?", (token,))
                    conn.commit()
            self._send_json(
                200,
                {"ok": True},
                headers={"Set-Cookie": f"{SESSION_COOKIE}=; HttpOnly; SameSite=Lax; Path=/; Max-Age=0"},
            )
            return

        if parsed.path == "/api/attempts":
            data = self._read_json()
            if data is None:
                self._send_json(400, {"error": "Invalid JSON payload"})
                return

            with get_db() as conn:
                user, _ = self._get_current_user(conn)
                if not user:
                    self._send_json(401, {"error": "Please log in to save your attempt."})
                    return

                now = datetime.now(timezone.utc).isoformat()
                breakdown = json.dumps(data.get("tierBreakdown", {}))
                conn.execute(
                    """
                    INSERT INTO attempts (
                        user_id, track_id, track_title, tier,
                        correct, wrong, skipped, total, percent,
                        tier_breakdown_json, created_at
                    )
                    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
                    """,
                    (
                        user["id"],
                        str(data.get("trackId", "")),
                        str(data.get("trackTitle", "")),
                        str(data.get("tier", "All")),
                        int(data.get("correct", 0)),
                        int(data.get("wrong", 0)),
                        int(data.get("skipped", 0)),
                        int(data.get("total", 0)),
                        int(data.get("percent", 0)),
                        breakdown,
                        now,
                    ),
                )
                conn.commit()
                analytics = build_analytics_for_user(conn, user["id"])
                self._send_json(201, {"analytics": analytics})
            return

        self._send_json(404, {"error": "Endpoint not found"})

    def do_DELETE(self):
        parsed = urllib.parse.urlparse(self.path)
        if parsed.path == "/api/attempts":
            with get_db() as conn:
                user, _ = self._get_current_user(conn)
                if not user:
                    self._send_json(401, {"error": "Not authenticated"})
                    return
                conn.execute("DELETE FROM attempts WHERE user_id = ?", (user["id"],))
                conn.commit()
                self._send_json(200, {"analytics": build_analytics_for_user(conn, user["id"])})
            return
        self._send_json(404, {"error": "Endpoint not found"})


if __name__ == "__main__":
    init_db()
    server = ThreadingHTTPServer(("127.0.0.1", PORT), BrainQuestHandler)
    print(f"BrainQuest backend running at http://127.0.0.1:{PORT}/login.html")
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        print("\nShutting down BrainQuest server.")
        server.server_close()
