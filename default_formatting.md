# Default formatting
This is the default formatting used by all decks unless specified otherwise.

## Required card types

- Definition (Definice)
  - definitions are marked as such in the provided materials
- Theorem, including all assumptions (Věta)
  - theorems are marked as such in the provided materials
  - there should an extra explaining what would happen if one of these assumptions was broken (very briefly)
- Theorem proof (Důkaz věty)
  - Proof should contain both the general strategy and a formal definition
  - Formulas are a part of theorems 
  - theorem proofs are a part of the theorem in the provided materials


## Requirements

- Separate theorem statements from their proofs.
- Preserve all quantifiers and assumptions.
- Cover every official theoretical exam question.
- Distinguish examinable content from supplementary material.
- Avoid cards that only test numerical calculations.

## Tags

Use only card type (definice, věta etc.) and chapter (1, 2, 3 etc.) as tags.

## Formatting
- Use the format: ID, Front, Back, Add reverse, Extra, Tags
  - Add reverse is true for definitions, false for theorems and proofs
  - ID format is <subject code>-<card number>, do not include card type as those may change
  - Extra is meant for explaining finer details.
  - sources are deliberately excluded, they are meant for a separate file

## Card ordering

- The row order in `cards.csv` defines the intended learning order, independently of card IDs.
- Group cards by chapter and order them according to the logical progression of the source material.
- Introduce definitions before theorems that depend on them.
- Place theorem proofs immediately after their corresponding theorem statements.
- Insert newly created cards at their appropriate position rather than appending them to the end of the file.
- Preserve permanent card IDs when reordering cards.