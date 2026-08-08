# Safety and error policy

TWDD optimizes evidence only inside a fixed safety envelope. It does not relax that envelope to finish a window.

## Error responses

### Abort

Use `Abort` when continuing may cross a safety, money, authorization, data-integrity, privacy, or legal boundary; when side-effect budgets are exhausted; when state is uncertain; or when evidence collection itself fails for a critical path.

An abort should move the system to a known-safe state, stop new external effects, preserve evidence, and notify the accountable operator.

### Isolate

Use `Isolate` when the failed component or scenario has a clear containment boundary. Confirm that its state and side effects cannot contaminate later scenarios before continuing.

### Degrade

Use `Degrade` when an optional capability can be disabled while the core observation remains meaningful and safe. The reduced mode, reason, start time, and affected scenarios must be visible.

### Continue

Use `Continue` only for a named, expected, non-critical fault that does not change the decision being observed. Record it as an exception outcome, not a pass.

## Default rule

```text
unclassified_error → Abort
uncertain_state    → Abort
budget_exhausted   → Abort
```

An agent or operator may raise a response from `Continue` to `Abort` during a run. Lowering an error response or raising a side-effect budget requires a new human decision outside the active window.

## Minimum guardrails

- explicit side-effect, cost, rate, and exposure budgets;
- idempotency or deduplication where repeated effects are possible;
- a tested kill switch and a named human operator;
- bulkheads between independent scenarios or components;
- recovery checkpoints and post-recovery health checks;
- clocks, correlation IDs, logs, metrics, and traces sized for the full window;
- redaction and access control for captured inputs and responses; and
- a fallback path when evidence storage or observability fails.

## High-impact domains

Market-connected software, payments, permissions, destructive migrations, medical devices, safety equipment, and regulated systems need domain-specific governance. TWDD may organize a pre-approved validation window, but it does not authorize real effects, replace legal review, or weaken pre-trade, access, exposure, rollback, and emergency-stop controls.

[Working method](method.md) · [Manifest](manifest.md) · [한국어](ko/safety.md)
