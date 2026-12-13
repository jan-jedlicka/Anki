# Local card browser

From the Anki workspace, run:

```sh
python3 card-viewer/server.py
```

Open <http://localhost:1234/> to choose a deck, or go directly to <http://localhost:1234/NMAG111> or <http://localhost:1234/NMIN105>. The viewer automatically finds folders containing `cards.csv` and reads each CSV again when you reload. Stop it with Ctrl+C. To use another port, pass `--port 1235`.

Python 3 is the only server dependency. MathJax is loaded from a CDN, so rendering formulas requires an internet connection. If it cannot load, the page displays the formulas as source text. Card fields are treated as trusted local HTML. The viewer binds only to localhost. Use **Edit card** to edit the card fields directly in the deck CSV; save or cancel before navigating. The editor uses HTML and MathJax source, keeps IDs fixed, and refuses to overwrite a card changed elsewhere since editing began. Save with the button or Ctrl/⌘+Enter. Export the deck again to include changes in an Anki package. Enter a review note to mark a card. Notes save when you move to another card, change the search, press Ctrl+Enter (Command+Enter on macOS). Clear the field and save or move to another card to remove its mark. Notes persist in `card-viewer/feedback.json`, organized by deck and card ID with UTC update timestamps, so agents can read them when reviewing cards. Saving an edited note replaces the previous note for that card.

The front, back, extra information, and review note are visible together. Use **Left/Right Arrow** to move between cards, **/** to focus search, **R** to focus the review note, and **Ctrl+Enter** (or **Command+Enter** on macOS) to save it. Press **Escape** to leave the review note and use the arrow shortcuts. Arrow navigation keeps the note unfocused, so you can continue browsing; press **R** to edit a note. Tab reaches the review note first and Next second; using a navigation button focuses the next card’s review note. If saving fails, the current card and its note remain in place.
