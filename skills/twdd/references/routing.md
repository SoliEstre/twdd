# TWDD routing

Use TWDD when all are true:

- meaningful real validation is scarce, scheduled, slow, costly, or hard to reproduce;
- several planned observations benefit from one window;
- ordinary paths can be exercised before the window;
- consequential side effects can be measured and bounded;
- non-critical failures have demonstrable containment or reduced modes;
- critical state and evidence remain observable;
- a human can stop new effects independently; and
- live events can be converted into offline replay assets.

Do not use TWDD when hard safety invariants are unknown, side effects are unbounded, state cannot be attributed, recovery cannot reach a known condition, or a human emergency stop is absent.

## Method composition

- Use **IDD** when product meaning is uncertain.
- Use **TDD or contract-first** when behavior and invariants are known.
- Use **TWDD** when meaningful real validation is scarce.

A common composition is:

```text
IDD discovery → human decision → TDD/contract encoding
→ TWDD real-window validation → replay-derived regression checks
→ independent delivery gates
```

TWDD never promotes an IDD probe and never overrides a failed contract.
