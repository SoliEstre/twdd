# Test Window Manifest

A manifest makes the live-window policy reviewable before execution. The following shape is a draft, not a stable schema.

```yaml
window_id: "window-2026-08-08-example"
status: planned
objective: "The decision this window must support"
availability:
  opens_at: "2026-08-08T09:00:00+09:00"
  closes_at: "2026-08-08T17:00:00+09:00"
  expected_duration_minutes: 480
stopping_rule:
  stop_starting_new_scenarios_at: "2026-08-08T16:30:00+09:00"
  shutdown_buffer_minutes: 30
  completion_condition: "Every scenario has a terminal outcome and evidence is flushed"
hard_boundary_review:
  decision: pending
  decided_by: "accountable human"
  decided_at: null
  evidence_paths: []
scenarios:
  - id: scenario-1
    order: 1
    max_duration_minutes: 60
    preconditions: ["Named preflight result"]
    expected_observations: ["Decision-relevant observation"]
    dependencies: []
    independence_boundary: "component or state boundary"
    reset_proof: "named reset or independence check"
abort_invariants:
  - "No effect beyond the approved exposure budget"
error_policy:
  unclassified: abort
  abort: ["hard-boundary uncertainty or lost critical evidence"]
  isolate: ["named contained fault with independence proof"]
  degrade: ["named reduced mode preserving the primary observation"]
  continue: ["named expected non-critical fault proven irrelevant"]
side_effect_budgets:
  - name: external_writes
    limit: 0
    unit: writes
    enforcement_point: "named adapter or controller"
    on_exhaustion: abort
observability:
  correlation_id: required
  clock: monotonic_and_wall
  logs: ["scenario lifecycle and recovery"]
  metrics: ["budget and evidence capacity"]
  traces: ["scenario-to-effect correlation"]
  capacity_check: required
recovery:
  checkpoints: ["known-state checkpoint"]
  health_checks: ["safety and evidence check"]
  kill_switch:
    owner: "named human"
    mechanism: "independent stop mechanism"
    last_rehearsed_at: "RFC 3339"
    independent_of_agent: true
evidence_paths: ["repository-relative evidence path"]
replay:
  target: fixture
  redaction_policy: "policy reference"
decision_owner: "accountable human"
arm_decision:
  decision: pending
  decided_by: "accountable human"
  decided_at: null
  evidence_paths: []
```

Add one enforced budget entry for every relevant quantity: count, cost, exposure, rate, current, force, travel, energy, or another domain limit. A zero limit is valid for a read-only window. `hard_boundary_review` is `pending`, `approved`, or `not-applicable`; an `arm` decision is invalid while it remains pending. `arm_decision` is `pending`, `arm`, or `no-arm`; only an accountable human changes it. A validator `PASS` confirms structure only. It is not an arm decision, safety certification, or execution authorization.

## Review questions

- Can every `Continue` item be shown not to affect the objective?
- Can every isolated scenario prove that its state does not leak?
- Does each side effect have a limit, idempotency plan, and owner?
- Can a human stop the system without the implementation agent?
- Will the evidence survive a process crash or network loss?
- Which live conditions cannot be reproduced offline?
- Does the stopping rule reserve enough time for safe shutdown and evidence flush?
- Were hard safety envelopes approved before this window rather than discovered inside it?

[Safety policy](safety.md) · [한국어](ko/manifest.md)
