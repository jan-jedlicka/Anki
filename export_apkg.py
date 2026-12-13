#!/usr/bin/env python3
"""Export one workspace deck to an Anki package."""

import argparse
import csv
import hashlib
import json
import re
import sys
from html.parser import HTMLParser
from pathlib import Path

ROOT = Path(__file__).resolve().parent
FIELDS = ('ID', 'Front', 'Back', 'Add reverse', 'Extra', 'Tags')
MODEL_ID = 1849602831


class ImageReferences(HTMLParser):
    def __init__(self):
        super().__init__()
        self.names = set()

    def handle_starttag(self, tag, attrs):
        if tag.lower() == 'img':
            self.names.update(value for key, value in attrs if key.lower() == 'src' and value)


def load_cards(deck_dir):
    with (deck_dir / 'cards.csv').open(encoding='utf-8-sig', newline='') as f:
        reader = csv.DictReader(f, strict=True)
        if tuple(reader.fieldnames or ()) != FIELDS:
            raise ValueError(f'Expected CSV columns: {", ".join(FIELDS)}')
        cards = list(reader)
    seen = set()
    for row in cards:
        if None in row or any(value is None for value in row.values()):
            raise ValueError('A CSV row has the wrong number of columns')
        card_id = row['ID'].strip()
        if not card_id or card_id in seen:
            raise ValueError(f'Empty or duplicate card ID: {card_id!r}')
        if not row['Front'].strip() or not row['Back'].strip():
            raise ValueError(f'{card_id}: Front and Back must not be empty')
        seen.add(card_id)
    return cards


def export(deck_dir, output):
    try:
        import genanki
    except ImportError as exc:
        raise ValueError('Install the dependency first: python3 -m pip install -r requirements.txt') from exc

    cards = load_cards(deck_dir)
    if not cards:
        raise ValueError('The deck contains no cards')
    identity_path = deck_dir / 'anki_identity.json'
    identity = json.loads(identity_path.read_text(encoding='utf-8')) if identity_path.exists() else {}
    reverse_field = identity.get('reverse_field', 'Add reverse')
    model_fields = ['ID', 'Front', 'Back', reverse_field, 'Extra']
    template_names = identity.get('template_names', ['Forward', 'Reverse'])
    guids = identity.get('note_guids', {})
    if len(set(guids.values())) != len(guids):
        raise ValueError('Duplicate Anki note identity in anki_identity.json')
    model = genanki.Model(
        identity.get('model_id', MODEL_ID), identity.get('model_name', 'Workspace cards'),
        fields=[{'name': name} for name in model_fields],
        templates=[
            {'name': template_names[0], 'qfmt': '{{Front}}',
             'afmt': '{{FrontSide}}<hr id="answer">{{Back}}{{#Extra}}<div class="extra">{{Extra}}</div>{{/Extra}}'},
            {'name': template_names[1], 'qfmt': '{{#' + reverse_field + '}}{{Back}}{{/' + reverse_field + '}}',
             'afmt': '{{FrontSide}}<hr id="answer">{{Front}}{{#Extra}}<div class="extra">{{Extra}}</div>{{/Extra}}'},
        ],
        css='''
.card { font-family: Arial, sans-serif; font-size: 20px; line-height: 1.5; text-align: center; color: black; background-color: white; }
.card ul, .card ol { display: table; margin-left: auto; margin-right: auto; text-align: left; }
.extra { margin-top: 16px; font-size: 80%; color: #777; font-style: italic; }
.nightMode .extra { color: #b5b5b5; }
''',
    )
    deck_id = int.from_bytes(hashlib.sha256(deck_dir.name.encode('utf-8')).digest()[:8], 'big') & 0x7fffffff
    deck = genanki.Deck(deck_id, deck_dir.name)
    images = ImageReferences()
    for row in cards:
        for field in ('Front', 'Back', 'Extra'):
            images.feed(row[field])
        deck.add_note(genanki.Note(
            model=model, fields=[row[name] for name in FIELDS[:-1]],
            tags=row['Tags'].split(), guid=guids.get(row['ID'].strip()) or genanki.guid_for(deck_dir.name, row['ID'].strip()),
        ))

    media = []
    for name in sorted(images.names):
        if not re.fullmatch(r'[^/\\:?#]+', name) or name in ('.', '..'):
            raise ValueError(f'Image reference must be a plain filename: {name!r}')
        path = deck_dir / 'sources' / 'images' / name
        if not path.is_file():
            raise ValueError(f'Image not found: {path}')
        media.append(str(path))
    package = genanki.Package(deck)
    package.media_files = media
    package.write_to_file(str(output))
    return len(cards)


def main():
    parser = argparse.ArgumentParser(description='Export a workspace deck to an Anki .apkg file.')
    parser.add_argument('deck', help='Deck folder name, for example NMAG111')
    parser.add_argument('-o', '--output', type=Path, help='Output file (default: compiled-decks/DECK.apkg in the workspace)')
    args = parser.parse_args()
    if Path(args.deck).name != args.deck or args.deck in ('.', '..'):
        parser.error('deck must be a workspace folder name')
    deck_dir = ROOT / args.deck
    output = args.output or ROOT / 'compiled-decks' / f'{args.deck}.apkg'
    try:
        if args.output is None:
            output.parent.mkdir(exist_ok=True)
        count = export(deck_dir, output)
    except (OSError, ValueError, csv.Error, UnicodeError) as exc:
        print(f'Export failed: {exc}', file=sys.stderr)
        return 1
    print(f'Exported {count} notes to {output}')
    return 0


if __name__ == '__main__':
    sys.exit(main())
