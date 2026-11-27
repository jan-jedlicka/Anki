# Anki workspace

## Scope

- Work only within the subject specified by the user.
- Read the subject-specific `AGENTS.md` before performing any task, do NOT edit any `AGENTS.md` file unless specifically requested.
- Do not modify other subjects unless explicitly requested.
- Follow subject-specific requirements regarding card content, style and language.


## Sources

- Base cards on materials in the subject's `sources/` directory. If any images are needed, keep them in `sources/images/` subfolder.
- Include a source reference for every Anki card.
- Do not invent missing information.
- Report inconsistencies and ambiguities in source materials.
- Keep a `README.md` in the `sources/` directory for a brief info about the sources.
- Keep a `card_sources.csv` in the subject's directory for matching a card to its sources (<card id>, <source>).
- Keep a brief `coverage.md` file in each subject's folder for keeping track of included topics.

## Card management

- Store cards in the subject's `cards.csv` file.
- Preserve existing card IDs.
- Never reuse an ID belonging to a deleted card.
- Check existing cards for duplicates before adding new ones.
- Do not delete cards without explicit permission.
- Keep questions unambiguous and answers self-contained.

## Formatting

- Use UTF-8 encoding.
- Follow the workspace-wide CSV schema.
- Create cards in Czech. Preserve the terminology and mathematical notation used in the lectures.
- Use MathJax for mathematical expressions.
- Use HTML for formatting supported by Anki.
- Unless specified otherwise, use this template for cards: ID, Front, Back, Extra, Tags
  - ID format is <subject code>-<card number>, do not include card type as those may change
  - Extra is meant for explaining finer details.
  - sources are deliberately excluded, they are meant for a separate file

## Validation

- Check CSV validity and ID uniqueness.
- Review newly created and modified cards for accuracy.
- Summarize all changes and unresolved issues.