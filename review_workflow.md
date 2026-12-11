# Card review and instruction refinement

## Feedback analysis

1. Read the relevant subject instructions, default formatting rules and reviewer feedback.
2. Identify new feedback that has not already been addressed.
3. Group feedback by underlying cause rather than literal wording.
4. Identify other cards affected by the same problem.
5. Determine whether each issue represents:
   - An isolated card error.
   - A violation of an existing instruction.
   - A missing or ambiguous instruction.
   - A subject-specific preference.

## Instruction proposals

When feedback reveals a missing or ambiguous instruction, propose a minimal change in `card-viewer/rule_proposals.md`.

Each proposal must include:

- A unique proposal ID.
- The underlying problem.
- Supporting feedback and card IDs.
- The intended scope.
- The target instruction file and section.
- The exact text to add, replace or remove.
- Any potential conflicts with existing instructions.
- Approval status.

Do not propose duplicate rules or create new rules when an existing rule is sufficient.

Prefer refining an existing rule over adding a redundant one.

## Approval

Never modify instruction files without explicit approval of the specific proposed change.

Approval of card corrections does not constitute approval of instruction changes.

When a proposal is approved, apply only the approved change. Do not reformat, reorganise or rewrite unrelated instructions.

Record accepted and rejected proposals to prevent repeatedly proposing the same changes.

## Card corrections

When correcting reviewed cards, check other cards for the same systematic problem.

Preserve card IDs and follow existing restrictions on deletion.

Do not clear or discard historical feedback. Record which feedback has been processed.

## Future generation

Use the approved instruction files as the authoritative source of card design requirements.

Do not treat pending or rejected proposals as established rules.