# Architecture Decision Records

An architecture decision record (ADR) explains one important choice: what the options were, what was
decided and what follows from it. Write one only for real trade-offs, such as the technology stack, data
storage, the weekly planning model or the backup format, not for routine choices.

Name the file `NNNN-short-title.md` (for example `0001-technology-stack.md`) and use this structure:

```markdown
# NNNN — Title

- Status: proposed | accepted | superseded by NNNN
- Date: YYYY-MM-DD
- Deciders: names

## Context

## Decision

## Consequences
```

## Records

| ADR | Title | Status |
|---|---|---|
| [0001](0001-technology-stack.md) | Technology stack | Accepted |
| [0002](0002-code-organisation.md) | Code organisation in three layers | Accepted |
| [0003](0003-weekly-planning-model.md) | Weekly planning model | Accepted (US-09) |
| [0004](0004-backup-format.md) | Backup format and restore | Accepted (US-12) |
| [0005](0005-feature-folders-inside-layers.md) | Section folders inside each layer | Accepted (#68, #80) |
