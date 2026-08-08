# 테스트 창 Manifest

Manifest는 실환경 창 정책을 실행 전에 검토할 수 있게 합니다. 다음 형태는 초안이며 안정된 스키마가 아닙니다.

```yaml
window_id: "window-2026-08-08-example"
status: planned
objective: "이 창이 뒷받침해야 할 결정"
availability:
  opens_at: "2026-08-08T09:00:00+09:00"
  closes_at: "2026-08-08T17:00:00+09:00"
  expected_duration_minutes: 480
stopping_rule:
  stop_starting_new_scenarios_at: "2026-08-08T16:30:00+09:00"
  shutdown_buffer_minutes: 30
  completion_condition: "모든 시나리오가 종결 상태를 갖고 증거 저장을 마침"
hard_boundary_review:
  decision: pending
  decided_by: "책임지는 사람"
  decided_at: null
  evidence_paths: []
scenarios:
  - id: scenario-1
    order: 1
    max_duration_minutes: 60
    preconditions: ["이름 붙인 사전 점검 결과"]
    expected_observations: ["결정에 필요한 관찰"]
    dependencies: []
    independence_boundary: "구성요소 또는 상태 경계"
    reset_proof: "이름 붙인 초기화 또는 독립성 검사"
abort_invariants:
  - "승인된 노출 예산을 넘는 동작 없음"
error_policy:
  unclassified: abort
  abort: ["강한 경계 불확실성 또는 핵심 증거 손실"]
  isolate: ["독립성이 증명된 지정 격리 오류"]
  degrade: ["핵심 관찰을 보존하는 지정 축소 모드"]
  continue: ["무관함이 증명된 지정 비핵심 오류"]
side_effect_budgets:
  - name: external_writes
    limit: 0
    unit: writes
    enforcement_point: "지정 어댑터 또는 제어기"
    on_exhaustion: abort
observability:
  correlation_id: required
  clock: monotonic_and_wall
  logs: ["시나리오 수명주기와 복구"]
  metrics: ["예산과 증거 용량"]
  traces: ["시나리오부터 외부 효과까지의 상관관계"]
  capacity_check: required
recovery:
  checkpoints: ["알려진 상태 체크포인트"]
  health_checks: ["안전과 증거 검사"]
  kill_switch:
    owner: "지정된 사람"
    mechanism: "에이전트와 독립된 중단 수단"
    last_rehearsed_at: "RFC 3339"
    independent_of_agent: true
evidence_paths: ["저장소 기준 증거 경로"]
replay:
  target: fixture
  redaction_policy: "정책 참조"
decision_owner: "책임지는 사람"
arm_decision:
  decision: pending
  decided_by: "책임지는 사람"
  decided_at: null
  evidence_paths: []
```

횟수·비용·노출·속도·전류·힘·이동량·에너지 등 관련된 모든 수량마다 실제 집행 지점이 있는 예산 항목을 둡니다. 읽기 전용 창에는 0 한도가 유효합니다. `hard_boundary_review`는 `pending`, `approved`, `not-applicable` 중 하나이며 이 값이 `pending`이면 `arm`할 수 없습니다. `arm_decision`은 `pending`, `arm`, `no-arm` 중 하나이며 책임지는 사람만 바꿉니다. Validator의 `PASS`는 구조 확인일 뿐 활성화 결정, 안전 인증, 실행 허가가 아닙니다.

## 검토 질문

- 모든 `Continue` 항목이 창의 목적에 영향을 주지 않음을 보일 수 있습니까?
- 격리된 시나리오의 상태가 새지 않음을 확인할 수 있습니까?
- 모든 부작용에 한도·멱등성 계획·소유자가 있습니까?
- 구현 에이전트 없이도 사람이 시스템을 멈출 수 있습니까?
- 프로세스나 네트워크가 끊겨도 증거가 보존됩니까?
- 어떤 실환경 조건을 오프라인에서 재현하지 못합니까?
- 중단 규칙이 안전 종료와 증거 저장 시간을 충분히 남깁니까?
- 강한 안전 한도를 이 창에서 처음 탐색하지 않고 사전에 승인했습니까?

[안전 정책](safety.md) · [English](../manifest.md)
