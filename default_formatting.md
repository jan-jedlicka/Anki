# Default formatting
This is the default formatting used by all decks unless specified otherwise.

## Required card types

- Definition (Definice)
  - definitions are marked as such in the provided materials
- Theorem, including all assumptions (Věta)
  - theorems are marked as such in the provided materials
- Theorem proof (Důkaz věty)
  - Proof should contain both the general strategy and a formal definition
  - Formulas are a part of theorems 
  - theorem proofs are a part of the theorem in the provided materials
  - do not rely on theprems that were for some reason not included
  - when relying on a theorem do NOT use its number but what is it about (the number has absolutely no pedagogical value)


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
  - Add reverse is true for definitions (where it uniquely and naturally identifies the concept and does not name it; Think about the pedagogical value of a reverse and only then enable it), false for theorems and proofs
  - ID format is <subject code>-<card number>, do not include card type as those may change
  - Extra explains the subject, not the card’s role or exam status. It is specified furher in card types.
    - Extra: Where pedagogically useful, briefly explain why a significant assumption is necessary, preferably using a simple counterexample or describing how the conclusion can fail. Do not imply that every assumption is necessary if the theorem remains valid without it. Omit the explanation when it would be trivial or misleading.
  - sources are deliberately excluded, they are meant for a separate file
  - Definition fronts should name the concept without revealing its setup or introducing specific notation, unless needed for clarity.
  - Definition answers should start with an intuitive explanation, followed by the formal definition in a separate paragraph when it adds information or precision. If the two formulations would be equivalent, give the definition only once; avoid repeating the concept's name unnecessarily.
  - Proof fronts should say “Důkaz” followed by the name of the theorem and include its complete statement. Put the strategy and the formal proof directly on the back, without hiding the proof in expandable HTML.
  - When a card defines several concepts, put each concept and its definition on a separate line or in a separate list item.

## Card ordering

- The row order in `cards.csv` defines the intended learning order, independently of card IDs.
- Group cards by chapter and order them according to the logical progression of the source material.
- Introduce definitions before theorems that depend on them.
- Place theorem proofs immediately after their corresponding theorem statements.
- Insert newly created cards at their appropriate position rather than appending them to the end of the file.
- Preserve permanent card IDs when reordering cards.