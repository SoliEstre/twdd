# TWDD, IDD, TDD의 관계

세 방법은 서로 다른 질문에 답합니다.

| 방법 | 주된 제약 | 핵심 질문 | 영구 산출물 |
|---|---|---|---|
| IDD | 제품 의미가 불확실함 | 어떤 동작을 채택해야 하는가? | 사람의 결정과 승인된 계약 후보 |
| TDD / Contract-first | 동작을 명세할 만큼 알고 있음 | 구현이 합의한 동작을 만족하는가? | 반복 가능한 테스트·계약·회귀 보호 |
| TWDD | 의미 있는 실환경 검증이 희소함 | 한 번의 안전한 창에서 리플레이 가능한 증거를 어떻게 최대화하는가? | 증거 묶음·리플레이 자산·묶음 개선 계획 |

## 조합 경로

```text
IDD 탐침
  → 사람이 동작 선택
  → 테스트와 계약으로 동작 고정
  → TWDD로 희소한 실환경 검증 창 준비
  → 실환경 발견을 오프라인 회귀 테스트로 전환
  → 독립 배포 게이트 유지
```

TWDD는 IDD가 없는 일반 프로젝트에도 적용할 수 있습니다. 동작이 이미 명확할 때 TDD를 대체하지 않으며, 실환경 실행이 완주됐다는 이유로 불확실한 제품 동작이 올바르게 되지도 않습니다.

## 비교 인포그래픽

두 프로젝트에 같은 바이너리 파일을 중복하지 않도록 공개 IDD 저장소가 소셜 이미지의 기준 원본을 관리합니다.

- [한국어 TDD · IDD · TWDD 인포그래픽](https://github.com/SoliEstre/idd/blob/main/assets/social/idd-twdd-tdd-comparison-x.png)
- [영문 TDD · IDD · TWDD 인포그래픽](https://github.com/SoliEstre/idd/blob/main/assets/social/idd-twdd-tdd-comparison-x-en.png)

[English](../relationship.md) · [IDD 공개 프로젝트](https://github.com/SoliEstre/idd)
