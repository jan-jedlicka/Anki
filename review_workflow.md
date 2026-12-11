# Review workflow

## 1. Feedback analysis

- Read `card-viewer/feedback.json`, existing rule proposals and the applicable instruction files.
- Identify individual issues within each feedback entry.
- Group issues by their underlying cause, rather than their literal wording.
- Identify other cards affected by the same problem, including cards without explicit feedback.
- Distinguish between isolated errors, violations of existing instructions and missing or ambiguous instructions.

## 2. Rule proposals

When an issue reveals a general preference or systematic problem that is not adequately addressed by existing instructions, create a proposal in `card-viewer/rule_proposals.md`.

Each proposal must contain:

- A unique proposal ID and descriptive title.
- A brief explanation of the underlying problem.
- References to the originating card IDs and their relevant feedback.
- The intended scope of the rule.
- The target instruction file and section.
- The exact instruction change proposed.

Before creating a proposal:

- Check whether an existing instruction already addresses the issue.
- Check whether an existing proposal addresses the same problem.
- Prefer refining an existing instruction over introducing redundant rules.
- Merge related proposals where appropriate.

Do not modify instruction files during feedback analysis.

## 3. Rule implementation

Implement a rule proposal only after explicit user approval.

- Apply only the approved changes to the relevant instruction files.
- Do not rewrite, reorganise or reformat unrelated instructions.
- Remove the proposal from `rule_proposals.md` once the approved rule has been implemented.
- Correct the affected cards in accordance with the approved rule.
- Check other cards for the same systematic problem and if so, fix it.

## 4. Feedback resolution

`card-viewer/feedback.json` contains unresolved issues only.

- Resolve isolated errors and violations of existing instructions without creating unnecessary rule proposals.
- When feedback requests removal of a card, delete the card and mark its source registry entry `REMOVED`.
- Remove an issue from feedback only after the corresponding card has been corrected or deleted and any required instruction change has been implemented.
- If a feedback entry contains multiple issues, remove only the resolved issues.
- Preserve all remaining unresolved issues.
- Delete feedback entries that no longer contain any issues.
- Delete empty subject objects from the feedback file.
- When deleting a card, extract any relevant rule proposals before removing its associated feedback.

Do not maintain separate archives of resolved feedback or implemented rule proposals. Historical versions are preserved in Git.

## 5. Validation

After processing feedback:

- Verify that all remaining feedback references existing cards.
- Verify that implemented proposals have been removed.
- Verify that unresolved proposals and feedback have been preserved.
- Validate any modified cards and their source references.
- Summarise corrected cards, proposed rules, implemented rules and unresolved issues.