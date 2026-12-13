#!/usr/bin/env python3
"""Local browser for the workspace's card CSV files and feedback."""
import argparse
import csv
import json
import mimetypes
import os
import tempfile
import threading
import time
from datetime import datetime, timezone
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import unquote, urlsplit

ROOT = Path(__file__).resolve().parent.parent
ASSETS = Path(__file__).resolve().parent
FEEDBACK = ASSETS / "feedback.json"
CHANGES = ASSETS / "card_changes.json"
VETTED = ASSETS / "vetted.json"
LOCK = threading.Lock()


def read_vetted():
    if not VETTED.exists():
        return {}
    with VETTED.open(encoding='utf-8') as f:
        return json.load(f)


def write_vetted(data):
    fd, name = tempfile.mkstemp(dir=VETTED.parent, prefix='.vetted-', suffix='.tmp')
    try:
        with os.fdopen(fd, 'w', encoding='utf-8') as f:
            json.dump(data, f, ensure_ascii=False, indent=2)
            f.write('\n')
        os.replace(name, VETTED)
    finally:
        if os.path.exists(name):
            os.unlink(name)


def read_feedback():
    if not FEEDBACK.exists():
        return {}
    with FEEDBACK.open(encoding="utf-8") as f:
        return json.load(f)


def write_feedback(data):
    fd, name = tempfile.mkstemp(dir=FEEDBACK.parent, prefix=".feedback-", suffix=".tmp")
    try:
        with os.fdopen(fd, "w", encoding="utf-8") as f:
            json.dump(data, f, ensure_ascii=False, indent=2)
            f.write("\n")
        os.replace(name, FEEDBACK)
    finally:
        if os.path.exists(name):
            os.unlink(name)


def decks():
    return sorted(p.parent.name for p in ROOT.glob('*/cards.csv') if p.is_file())


def read_changes():
    if not CHANGES.exists():
        return {}
    with CHANGES.open(encoding='utf-8') as f:
        return json.load(f)


def write_changes(data):
    fd, name = tempfile.mkstemp(dir=CHANGES.parent, prefix='.card-changes-', suffix='.tmp')
    try:
        with os.fdopen(fd, 'w', encoding='utf-8') as f:
            json.dump(data, f, ensure_ascii=False, indent=2)
            f.write('\n')
        os.replace(name, CHANGES)
    finally:
        if os.path.exists(name):
            os.unlink(name)


def read_cards(name):
    with (ROOT / name / 'cards.csv').open(encoding='utf-8-sig', newline='') as f:
        cards = list(csv.DictReader(f, strict=True))
    ids = [row.get('ID') for row in cards]
    if any(not card_id for card_id in ids) or len(ids) != len(set(ids)):
        raise ValueError('Deck has missing or duplicate card IDs')
    return cards


def update_changes(name, cards):
    """Record new or edited fields, ignoring ordering; the first scan is a baseline."""
    with LOCK:
        state = read_changes()
        current = {row['ID']: row for row in cards}
        entry = state.get(name)
        if entry is None:
            entry = {'snapshot': current, 'modified': []}
            state[name] = entry
            write_changes(state)
        else:
            previous = entry['snapshot']
            modified = set(entry['modified'])
            modified.update(card_id for card_id, row in current.items()
                            if card_id not in previous or row != previous[card_id])
            modified.intersection_update(current)
            if previous != current or modified != set(entry['modified']):
                entry['snapshot'] = current
                entry['modified'] = sorted(modified)
                write_changes(state)
        return entry['modified']


def watch_cards():
    while True:
        for name in decks():
            try:
                update_changes(name, read_cards(name))
            except (OSError, ValueError, csv.Error, UnicodeError) as exc:
                print(f'Could not track {name}: {exc}', flush=True)
        time.sleep(2)


class Handler(BaseHTTPRequestHandler):
    def respond(self, status, content, content_type):
        self.send_response(status)
        self.send_header('Content-Type', content_type)
        self.send_header('Content-Length', str(len(content)))
        self.send_header('Cache-Control', 'no-store')
        self.send_header('X-Content-Type-Options', 'nosniff')
        self.end_headers()
        self.wfile.write(content)

    def do_GET(self):
        path = unquote(urlsplit(self.path).path)
        if path == '/api/decks':
            return self.respond(200, json.dumps(decks()).encode(), 'application/json; charset=utf-8')
        if path.startswith('/api/feedback/'):
            name = path.removeprefix('/api/feedback/')
            if name not in decks():
                return self.respond(404, b'Deck not found', 'text/plain; charset=utf-8')
            try:
                with LOCK:
                    data = read_feedback().get(name, {})
                return self.respond(200, json.dumps(data, ensure_ascii=False).encode(), 'application/json; charset=utf-8')
            except (OSError, ValueError) as exc:
                return self.respond(500, str(exc).encode(), 'text/plain; charset=utf-8')
        if path.startswith('/api/decks/'):
            name = path.removeprefix('/api/decks/')
            if name not in decks():
                return self.respond(404, b'Deck not found', 'text/plain; charset=utf-8')
            try:
                cards = read_cards(name)
                modified = update_changes(name, cards)
                with LOCK:
                    vetted = read_vetted().get(name, {})
                template = (ASSETS / 'anki-answer.html').read_text(encoding='utf-8').strip()
                data = json.dumps({'deck': name, 'cards': cards, 'modified': modified, 'vetted': vetted, 'answerTemplate': template}, ensure_ascii=False).encode('utf-8')
                return self.respond(200, data, 'application/json; charset=utf-8')
            except (OSError, ValueError, csv.Error, UnicodeError) as exc:
                return self.respond(500, str(exc).encode(), 'text/plain; charset=utf-8')
        if path == '/app.js':
            return self.respond(200, (ASSETS / 'app.js').read_bytes(), 'text/javascript; charset=utf-8')
        if path == '/style.css':
            return self.respond(200, (ASSETS / 'style.css').read_bytes(), 'text/css; charset=utf-8')
        if path == '/anki-card.css':
            return self.respond(200, (ASSETS / 'anki-card.css').read_bytes(), 'text/css; charset=utf-8')
        if path.startswith('/media/'):
            parts = path.split('/')
            if len(parts) == 4 and parts[2] in decks() and parts[3] not in ('', '.', '..'):
                folder = (ROOT / parts[2] / 'sources' / 'images').resolve()
                image = (folder / parts[3]).resolve()
                if image.parent == folder and image.is_file():
                    return self.respond(200, image.read_bytes(), mimetypes.guess_type(image.name)[0] or 'application/octet-stream')
            return self.respond(404, b'Image not found', 'text/plain; charset=utf-8')
        if path == '/' or path.strip('/') in decks():
            return self.respond(200, (ASSETS / 'index.html').read_bytes(), 'text/html; charset=utf-8')
        return self.respond(404, b'Not found', 'text/plain; charset=utf-8')

    def do_POST(self):
        path = unquote(urlsplit(self.path).path)
        if path.startswith('/api/vetted/'):
            name = path.removeprefix('/api/vetted/')
            if name not in decks():
                return self.respond(404, b'Deck not found', 'text/plain; charset=utf-8')
            if self.headers.get('Origin', '') != f'http://{self.headers.get("Host", "")}':
                return self.respond(403, b'Invalid origin', 'text/plain; charset=utf-8')
            try:
                length = int(self.headers.get('Content-Length', '0'))
                if length <= 0 or length > 65536:
                    raise ValueError('Invalid request size')
                payload = json.loads(self.rfile.read(length))
                card_id, vetted = payload['card_id'], payload['vetted']
                if not isinstance(card_id, str) or not isinstance(vetted, bool):
                    raise ValueError('Invalid card ID or vetted status')
                with LOCK:
                    if card_id not in {row['ID'] for row in read_cards(name)}:
                        raise ValueError('Card not found')
                    state = read_vetted()
                    entries = state.setdefault(name, {})
                    if vetted:
                        entries[card_id] = {'updated_at': datetime.now(timezone.utc).isoformat()}
                    else:
                        entries.pop(card_id, None)
                    if not entries:
                        state.pop(name, None)
                    write_vetted(state)
                return self.respond(200, b'{"ok": true}', 'application/json; charset=utf-8')
            except (KeyError, ValueError, TypeError, csv.Error, UnicodeError) as exc:
                return self.respond(400, str(exc).encode(), 'text/plain; charset=utf-8')
            except OSError as exc:
                return self.respond(500, str(exc).encode(), 'text/plain; charset=utf-8')
        if path.startswith('/api/cards/'):
            name = path.removeprefix('/api/cards/')
            if name not in decks():
                return self.respond(404, b'Deck not found', 'text/plain; charset=utf-8')
            if self.headers.get('Origin', '') != f'http://{self.headers.get("Host", "")}':
                return self.respond(403, b'Invalid origin', 'text/plain; charset=utf-8')
            try:
                length = int(self.headers.get('Content-Length', '0'))
                if length <= 0 or length > 1048576:
                    raise ValueError('Invalid request size')
                payload = json.loads(self.rfile.read(length))
                old, edited = payload['original'], payload['card']
                fields = ('ID', 'Front', 'Back', 'Add reverse', 'Extra', 'Tags')
                if not isinstance(old, dict) or not isinstance(edited, dict) or set(old) != set(fields) or set(edited) != set(fields):
                    raise ValueError('Invalid card fields')
                if any(not isinstance(edited[k], str) for k in fields) or edited['ID'] != old['ID']:
                    raise ValueError('Invalid card or changed ID')
                if not edited['Front'].strip() or not edited['Back'].strip():
                    raise ValueError('Front and Back must not be empty')
                with LOCK:
                    cards = read_cards(name)
                    index = next((i for i, row in enumerate(cards) if row['ID'] == old['ID']), None)
                    if index is None or cards[index] != old:
                        return self.respond(409, b'Card changed since editing started. Copy your edits and reload before saving.', 'text/plain; charset=utf-8')
                    registry = ROOT / name / 'card_sources.csv'
                    with registry.open(encoding='utf-8-sig', newline='') as f:
                        sources = list(csv.reader(f, strict=True))
                    refs = {row[0]: row[1] for row in sources[1:] if len(row) == 2}
                    ids = {row['ID'] for row in cards}
                    if len(refs) != len(sources) - 1 or any(i not in refs or refs[i] == 'REMOVED' for i in ids) or any(v != 'REMOVED' and i not in ids for i, v in refs.items()):
                        raise ValueError('Card and source registries are inconsistent')
                    cards[index] = edited
                    target = ROOT / name / 'cards.csv'
                    fd, tmp = tempfile.mkstemp(dir=target.parent, prefix='.cards-', suffix='.tmp')
                    try:
                        with os.fdopen(fd, 'w', encoding='utf-8', newline='') as f:
                            writer = csv.DictWriter(f, fieldnames=fields)
                            writer.writeheader()
                            writer.writerows(cards)
                        os.replace(tmp, target)
                    finally:
                        if os.path.exists(tmp):
                            os.unlink(tmp)
                update_changes(name, cards)
                return self.respond(200, b'{"ok": true}', 'application/json; charset=utf-8')
            except (KeyError, ValueError, TypeError, json.JSONDecodeError, csv.Error, UnicodeError) as exc:
                return self.respond(400, str(exc).encode(), 'text/plain; charset=utf-8')
            except OSError as exc:
                return self.respond(500, str(exc).encode(), 'text/plain; charset=utf-8')
        if path.startswith('/api/changes/reset/'):
            name = path.removeprefix('/api/changes/reset/')
            if name not in decks():
                return self.respond(404, b'Deck not found', 'text/plain; charset=utf-8')
            origin = self.headers.get('Origin', '')
            if origin != f'http://{self.headers.get("Host", "")}':
                return self.respond(403, b'Invalid origin', 'text/plain; charset=utf-8')
            try:
                with LOCK:
                    cards = read_cards(name)
                    state = read_changes()
                    state[name] = {'snapshot': {row['ID']: row for row in cards}, 'modified': []}
                    write_changes(state)
                return self.respond(200, b'{"ok": true}', 'application/json; charset=utf-8')
            except (OSError, ValueError, csv.Error, UnicodeError) as exc:
                return self.respond(500, str(exc).encode(), 'text/plain; charset=utf-8')
        if not path.startswith('/api/feedback/'):
            return self.respond(404, b'Not found', 'text/plain; charset=utf-8')
        name = path.removeprefix('/api/feedback/')
        if name not in decks():
            return self.respond(404, b'Deck not found', 'text/plain; charset=utf-8')
        # Reject cross-origin browser requests to this local service.
        origin = self.headers.get('Origin', '')
        if origin != f'http://{self.headers.get("Host", "")}':
            return self.respond(403, b'Invalid origin', 'text/plain; charset=utf-8')
        try:
            length = int(self.headers.get('Content-Length', '0'))
            if length <= 0 or length > 65536:
                raise ValueError('Invalid request size')
            payload = json.loads(self.rfile.read(length))
            card_id = payload.get('card_id')
            note = payload.get('note')
            if not isinstance(card_id, str) or not isinstance(note, str) or len(note) > 10000:
                raise ValueError('Invalid card ID or note')
            with (ROOT / name / 'cards.csv').open(encoding='utf-8-sig', newline='') as f:
                if card_id not in {row.get('ID') for row in csv.DictReader(f)}:
                    raise ValueError('Card not found')
            with LOCK:
                data = read_feedback()
                entries = data.setdefault(name, {})
                if note.strip():
                    entries[card_id] = {'note': note.strip(), 'updated_at': datetime.now(timezone.utc).isoformat()}
                else:
                    entries.pop(card_id, None)
                if not entries:
                    data.pop(name, None)
                write_feedback(data)
            return self.respond(200, json.dumps({'ok': True}).encode(), 'application/json; charset=utf-8')
        except (ValueError, TypeError, AttributeError, json.JSONDecodeError) as exc:
            return self.respond(400, str(exc).encode(), 'text/plain; charset=utf-8')
        except OSError as exc:
            return self.respond(500, str(exc).encode(), 'text/plain; charset=utf-8')


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--port', type=int, default=1234)
    args = parser.parse_args()
    server = ThreadingHTTPServer(('127.0.0.1', args.port), Handler)
    # Establish a baseline before announcing readiness.
    for name in decks():
        try:
            update_changes(name, read_cards(name))
        except (OSError, ValueError, csv.Error, UnicodeError) as exc:
            print(f'Could not track {name}: {exc}', flush=True)
    threading.Thread(target=watch_cards, daemon=True).start()
    print(f'Card viewer: http://localhost:{server.server_port}/', flush=True)
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        pass
    finally:
        server.server_close()
