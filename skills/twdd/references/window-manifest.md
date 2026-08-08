# Test Window Manifest

Create `twdd-window.json`. This draft shape is not a compatibility promise.

```json
{
  "manifest_version": "0.1-draft",
  "window_id": "window-2026-08-08-example",
  "status": "planned",
  "objective": "One decision the evidence must support",
  "availability": {
    "opens_at": "2026-08-08T09:00:00+09:00",
    "closes_at": "2026-08-08T17:00:00+09:00",
    "expected_duration_minutes": 480
  },
  "stopping_rule": {
    "stop_starting_new_scenarios_at": "2026-08-08T16:30:00+09:00",
    "shutdown_buffer_minutes": 30,
    "completion_condition": "Every scenario has a terminal outcome and evidence is flushed"
  },
  "hard_boundary_review": {
    "decision": "pending",
    "decided_by": "Project lead",
    "decided_at": null,
    "evidence_paths": []
  },
  "scenarios": [
    {
      "id": "scenario-1",
      "order": 1,
      "max_duration_minutes": 60,
      "preconditions": ["Named preflight result"],
      "expected_observations": ["Decision-relevant observation"],
      "dependencies": [],
      "independence_boundary": "Named state or component boundary",
      "reset_proof": "Named check that restores or proves independent state"
    }
  ],
  "abort_invariants": ["No effect beyond the approved exposure budget"],
  "error_policy": {
    "unclassified": "abort",
    "abort": ["Any hard-boundary uncertainty or lost critical evidence"],
    "isolate": ["Named contained fault with reset and independence proof"],
    "degrade": ["Named reduced mode that preserves the primary observation"],
    "continue": ["Named expected non-critical fault proven irrelevant"]
  },
  "side_effect_budgets": [
    {
      "name": "external_writes",
      "limit": 0,
      "unit": "writes",
      "enforcement_point": "Read-only adapter",
      "on_exhaustion": "abort"
    }
  ],
  "observability": {
    "correlation_id": "required",
    "clock": "monotonic_and_wall",
    "logs": ["Scenario lifecycle and recovery"],
    "metrics": ["Budget balance and evidence capacity"],
    "traces": ["Scenario-to-effect correlation"],
    "capacity_check": "required"
  },
  "recovery": {
    "checkpoints": ["Named known-state checkpoint"],
    "health_checks": ["Named safety and evidence check"],
    "kill_switch": {
      "owner": "On-site project lead",
      "mechanism": "Independent adapter disconnect",
      "last_rehearsed_at": "2026-08-07T17:00:00+09:00",
      "independent_of_agent": true
    }
  },
  "evidence_paths": ["evidence/window-2026-08-08-example/"],
  "replay": {
    "target": "fixture",
    "redaction_policy": "Remove external identifiers"
  },
  "decision_owner": "Project lead",
  "arm_decision": {
    "decision": "pending",
    "decided_by": "Project lead",
    "decided_at": null,
    "evidence_paths": []
  }
}
```

`side_effect_budgets` is extensible. Add a separate enforced limit for every relevant domain quantity, such as command count, cost, order exposure, current, force, travel, energy, duty cycle, or request rate. A zero budget is valid when the window must remain read-only.

`arm_decision.decision` is `pending`, `arm`, or `no-arm`. Only an accountable human may change it from `pending`. When it is `arm` or `no-arm`, `decided_at` and at least one preflight evidence path are required. The validator checks structure and consistency; it cannot verify physical safety, identity, evidence truth, or grant execution authority.

`hard_boundary_review.decision` is `pending`, `approved`, or `not-applicable`. It covers physical safety envelopes and other domain hard boundaries that must be settled outside the scarce live window. An `arm` decision is structurally invalid while this review is pending.

## Review questions

- Does every non-abort response name the exact condition and prove non-effect on hard boundaries?
- Can each scenario restore or prove independent state before the next scenario?
- Is each side-effect budget measured at an enforcement point?
- Can the named human stop new effects without the implementation agent?
- Will critical evidence survive a process or network failure?
- Which live conditions will replay omit or distort?
- Does the stopping rule leave enough time for safe shutdown and evidence flush?
- Are hard safety envelopes approved independently of this live window?
