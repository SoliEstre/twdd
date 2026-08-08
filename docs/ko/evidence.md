# 연구 근거

TWDD는 확립된 여러 공학 아이디어를 조합한 새 프로젝트 제안입니다. 이 페이지는 관련 선행 개념을 기록하지만, 각 출처가 TWDD 전체를 정의하거나 검증한다고 주장하지 않습니다.

## 관련 선행 개념

| 영역 | 가져오는 관점 | 출처 |
|---|---|---|
| 테스트 창 회수 | 1998년 진단 논문은 첫 오류 뒤 이후 테스트 창을 버리지 않고 계속 활용하는 문제를 직접 다룹니다. BIST 문맥은 소프트웨어 전달보다 좁지만 정보 회수 문제는 관련이 있습니다. | Jacob Savir, [“Salvaging Test Windows in BIST Diagnostics”](https://doi.org/10.1109/12.675718) |
| 실험계획법 | 최소 실행·시간·비용으로 최대 정보를 얻는 실험 설계를 지향합니다. TWDD는 특정 통계 설계가 아니라 창당 정보량 관점을 빌립니다. | NIST, [Process Improvement](https://www.itl.nist.gov/div898/handbook/pri/pri.htm)와 [Objectives of experimental design](https://www.itl.nist.gov/div898/handbook/pri/section1/pri11.htm) |
| 조합 테스트 | 모든 조합을 열거하지 않고도 상호작용을 덮어 오류 탐지 강도를 높일 수 있습니다. | NIST, [Combinatorial Testing](https://www.nist.gov/programs-projects/combinatorial-testing) |
| 테스트 우선순위 | 중요한 오류를 더 일찍 찾으면 제약된 테스트 순서의 가치를 높일 수 있습니다. | Elbaum, Rothermel, Kanduri, Malishevsky, [Selecting a Cost-Effective Test Case Prioritization Technique](https://doi.org/10.1002/stvr.310) |
| 회복탄력성 패턴 | 격벽, 제한된 재시도, 회로 차단기는 격리 패턴을 제공합니다. 강한 안전 경계를 넘겨 계속하는 근거는 아닙니다. | Microsoft Azure Architecture Center: [Bulkhead](https://learn.microsoft.com/en-us/azure/architecture/patterns/bulkhead), [Transient fault handling](https://learn.microsoft.com/en-us/azure/architecture/best-practices/transient-faults), [Circuit Breaker](https://learn.microsoft.com/en-us/azure/architecture/patterns/circuit-breaker) |
| 사건 이력과 리플레이 | 추가 전용 사건 이력은 상태 재구성과 추가 투영을 지원하지만 일관성·개인정보 trade-off가 있습니다. | Microsoft Azure Architecture Center, [Event Sourcing](https://learn.microsoft.com/en-us/azure/architecture/patterns/event-sourcing) |
| 기록과 재현 | 시스템 record/replay 연구는 실행을 수집하고 재현하는 실용적 방법과 오버헤드·환경 한계를 함께 보여줍니다. | O’Callahan 외, [Engineering Record And Replay For Deployability](https://www.usenix.org/system/files/conference/atc17/atc17-o_callahan.pdf) |
| 관찰성 | Trace, 메트릭, 로그와 baggage는 서로 보완적인 증거와 상관관계 수단입니다. | OpenTelemetry, [Signals](https://opentelemetry.io/docs/concepts/signals/)와 [Baggage](https://opentelemetry.io/docs/concepts/signals/baggage/) |
| 실험 중단 조건 | 장애 주입 시스템은 중단 조건과 모니터링을 핵심 안전장치로 둡니다. | AWS, [Fault Injection Service](https://docs.aws.amazon.com/fis/latest/userguide/what-is.html)와 [Stop conditions](https://docs.aws.amazon.com/fis/latest/userguide/stop-conditions.html) |
| 고영향 거래 통제 | 시장 접근·거래소 규정은 자동 주문에 사전 한도, 거부 통제, 일괄 취소와 긴급 중단이 필요한 이유를 보여줍니다. | SEC, [Market Access Rule FAQ](https://www.sec.gov/rules-regulations/staff-guidance/trading-markets-frequently-asked-questions/divisionsmarketregfaq-0); KRX, [Derivatives Market Business Regulation](https://global.krx.co.kr/contents/GLB/02/0201/0201040901/Derivatives_Market_Business_Regulation%28eng%29.pdf) |

## 아직 입증되지 않은 것

- TWDD가 실환경 재시험 횟수를 줄이는지
- 적절한 기준선보다 품질이나 전달 시간을 개선하는지
- 네 가지 오류 대응이 여러 도메인에서 일관적인지
- 각 대상 시스템에서 record/replay 충실도가 충분한지
- “Test-Window-Driven Development”라는 이름이 모든 선행 관행에서 고유한지

프로젝트는 사전 선언한 파일럿으로 이 주장을 평가하고 긍정 결과뿐 아니라 부정 결과도 공개해야 합니다.

[프로젝트 상태](status.md) · [English](../evidence.md)
