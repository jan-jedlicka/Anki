This repo is for the creation of Anki cards for MFF UK MOMP programme.

## Export to Anki

Install Python dependencies with `python3 -m pip install -r requirements.txt`,
then run `python3 export_apkg.py NMAG111` from the workspace. This creates
`compiled-decks/NMAG111.apkg`; use `-o path/to/file.apkg` to choose
another output. Import the package into Anki. The exporter works with any
workspace folder containing `cards.csv` and includes images referenced by plain
filename from that deck's `sources/images/` folder.

Card IDs provide stable Anki note identities across exports, so reimporting an
updated package updates matching notes. The CSV row order determines new-card
order; existing Anki scheduling is managed by Anki. A nonempty `Add reverse`
field creates a reverse card. Tags, HTML, and MathJax are preserved.


For NMAG111, `anki_identity.json` preserves the note and note type identities from the edited Anki package. Keep this file when rebuilding the deck; new cards receive stable identities from their card IDs. When importing over the edited package, choose “Always” for updating existing notes and note types so the corrections and styling are applied even if the collection has newer timestamps. Importing an updated package does not delete notes already in a collection.
