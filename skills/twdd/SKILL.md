---
name: twdd
description: Plan and execute Test-Window-Driven Development when meaningful real-world validation is scarce, scheduled, long-running, expensive, or tied to a market, partner, field visit, hardware rig, or limited environment. Use to maximize safe, decision-relevant, replayable evidence per test window through preflight, side-effect budgets, explicit Abort/Isolate/Degrade/Continue policy, observability, recovery, replay conversion, and batched repair. Do not use to ignore errors, relax hard safety boundaries, replace TDD or contracts, or authorize high-impact external actions.
---

# Test-Window-Driven Development

Treat a scarce real-world validation opportunity as a guarded evidence mission. Complete as much independent observation as safety permits, preserve every fault and recovery, turn live incidents into offline replay assets, and return to the next live window only for evidence unavailable locally.

## Workflow

1. **Confirm the constraint.** Verify that meaningful validation is genuinely scarce and that the system is preflightable, observable, bounded in side effects, recoverable or abortable, and owned by an accountable human. Read `references/routing.md` when the route is unclear.
2. **Frame one decision.** Declare the primary decision, opening and closing time, planned scenario order and time boxes, independence boundaries, expected observations, and a shutdown-aware stopping rule.
3. **Create the manifest.** Write `twdd-window.json` from `references/window-manifest.md`. Run `node <skill-dir>/scripts/validate-window.mjs twdd-window.json`. Treat a validator `PASS` as structural evidence only: it never grants permission to arm or execute the window.
4. **Preflight every cheap path.** Run applicable static, unit, property, contract, fixture, simulator, credential, clock, capacity, observability, and recovery checks. The live window MUST NOT be the first execution of ordinary code paths.
5. **Arm guardrails.** Confirm abort invariants, side-effect budgets, idempotency or deduplication, rate and exposure limits, recovery checkpoints, alert delivery, evidence capacity, and a kill switch controlled by a named human.
6. **Approve the error policy.** Map expected failure classes to `Abort`, `Isolate`, `Degrade`, or `Continue` before execution. Unclassified error, unknown state, exhausted budget, or lost critical evidence maps to `Abort`.
7. **Run planned scenarios.** Record correlation ID, wall and monotonic time, scenario boundary, input identity, decision, output, external response, state transition, exception, recovery, and budget snapshot.
8. **Contain without laundering.** Apply only the predeclared response. Mark every scenario `Pass`, `Fail`, `Degraded`, `Skipped`, `Inconclusive`, or `Aborted`. A recovered exception is not automatically a pass.
9. **Harvest and replay.** Preserve evidence and convert eligible live events into redacted fixtures, simulator inputs, or record/replay assets. Record fidelity gaps, nondeterminism, and unavailable dependencies.
10. **Batch repair.** Group findings by cause and violated boundary. Implement the smallest attributable correction set and verify it offline.
11. **Revalidate independently.** Run regression, recovery, contract, property, and adversarial checks. Consume another live window only for remaining evidence that cannot be obtained locally.
12. **Report honestly.** Measure objective coverage, evidence completeness, replay conversion, retest avoidance, wasted windows, and unsafe continuation. `Unsafe Continuation Count` has a target of zero and cannot be offset by any other metric.

## Error response policy

```text
Continue < Degrade < Isolate < Abort
```

- **Abort:** close the active window and stop new effects when safety, money, authorization, integrity, privacy, law, budget, known state, or critical evidence is at risk. Recovery may move only toward the predeclared safe state; it does not reopen the window.
- **Isolate:** quarantine a unit only when scoped state and side effects cannot contaminate the remainder.
- **Degrade:** enter a named reduced mode only when the primary observation remains safe and meaningful.
- **Continue:** proceed only past a named expected non-critical fault proven not to affect the decision or invariants.

Raise the response whenever doubt increases. Lowering a response or raising a side-effect budget requires a new human decision outside the active window.

## Required outputs

- `twdd-window.json` with objective, scenario order and time boxes, stopping rule, invariants, budgets, evidence, recovery, replay, and explicit human arm/no-arm ownership;
- preflight evidence and an arm/no-arm decision;
- correlated per-scenario outcomes that retain faults and recovery;
- replay assets with fidelity gaps;
- a cause-oriented batch repair plan and offline verification; and
- a window report including negative and safety metrics.

## Non-negotiable rules

- Safety and bounded side effects outrank window completion.
- Do not swallow exceptions or turn recovery into a silent pass.
- Do not continue from unknown state or missing critical telemetry.
- Do not let one failed scenario contaminate later scenarios without reset or independence proof.
- Hard safety envelopes MUST already be approved before a live window; TWDD MUST NOT discover them by trial in the scarce environment.
- A validator `PASS` is not an arm decision, safety certification, or execution authorization.
- TWDD does not replace TDD, contract-first work, domain controls, legal review, or human authority.
- Do not claim first-window success, historical novelty, or comparative improvement without public pilot evidence.

## Resources

- Read `references/routing.md` for applicability, non-applicability, and composition with IDD and TDD.
- Read `references/window-manifest.md` before creating or reviewing the window manifest.
- Run `scripts/validate-window.mjs` before arming a window and after any policy change.
- Use `examples/window-valid.json` and `examples/window-invalid.json` to verify validator behavior after changing the manifest shape.
