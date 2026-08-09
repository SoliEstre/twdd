<div align="center">
  <img src="assets/twdd-readme-banner.png" alt="TWDD — 희소한 테스트 창 한 번에서 더 많이 배우기" width="100%">

  # 테스트 창 주도 개발

  **희소한 테스트 창 한 번에서 더 많이 배우세요.**

  [![상태: 연구 초안](https://img.shields.io/badge/status-research%20draft-F3C94A?style=flat-square&labelColor=121722)](docs/ko/status.md)
  [![라이선스: MIT](https://img.shields.io/badge/license-MIT-5AE0D0?style=flat-square&labelColor=121722)](LICENSE)
  [![에이전트 스킬: 0.1.0 초안](https://img.shields.io/badge/agent%20skill-0.1.0--draft-F3C94A?style=flat-square&labelColor=121722)](docs/ko/skills.md)
  [![검증](https://img.shields.io/github/actions/workflow/status/SoliEstre/twdd/validate.yml?branch=main&style=flat-square&label=validate)](https://github.com/SoliEstre/twdd/actions/workflows/validate.yml)
  [![Pages](https://img.shields.io/github/actions/workflow/status/SoliEstre/twdd/pages.yml?branch=main&style=flat-square&label=pages)](https://twdd.estre.so/ko/)

  [소개 사이트](https://twdd.estre.so/ko/) · [English](README.md) · [방법](docs/ko/method.md) · [안전](docs/ko/safety.md) · [AI 사양](ai/twdd-spec.md)
</div>

## 문제

어떤 테스트는 바로 반복할 수 있습니다. 반면 시장 운영시간, 하드웨어 장비, 현장 방문, 파트너 시스템이나 열두 시간의 장기 실행이 있어야 가능한 테스트도 있습니다. 평범한 코딩 실수 하나가 기회를 통째로 날릴 수 있고, 다음 실제 시도는 하루나 일주일 뒤일 수 있습니다.

TWDD는 두 번째 유형을 위한 연구 단계 방법론입니다. 희소한 테스트 창을 미리 준비해 비핵심 오류는 격리하고, 안전한 나머지 실행은 이어가며, 유용한 사건을 오프라인 리플레이와 개선에 쓸 증거로 바꿉니다.

> TWDD는 오류 무시가 아닙니다. 무엇이 전체 실행을 멈춰야 하고 무엇을 안전하게 격리할 수 있는지 실행 전에 정하는 방법입니다.

## 작업 흐름

```text
창 정의 → 사전 점검 → 안전장치 활성화 → 실행
       → 격리 / 기능 저하 → 증거 수확
       → 리플레이 → 묶음 개선 → 재검증
```

실제 테스트 창은 방법의 일부일 뿐입니다. 실행 전 준비, 증거 보존, 실환경 사건을 반복 가능한 로컬 테스트로 전환하는 작업에서 대부분의 효과가 나옵니다.

## 네 가지 오류 대응

| 대응 | 사용하는 때 | 동작 |
|---|---|---|
| `Abort` | 안전·금전·권한·데이터 무결성·법적 한도를 넘을 수 있음 | 알려진 안전 상태로 중단하고 추가 부작용을 차단합니다. |
| `Isolate` | 한 구성요소나 시나리오가 나머지를 오염시킬 수 있음 | 해당 단위를 격리하고 독립된 시나리오만 계속합니다. |
| `Degrade` | 선택 기능 없이도 핵심 관찰을 안전하게 유지할 수 있음 | 미리 정한 축소 모드로 전환하고 기록합니다. |
| `Continue` | 예상한 비핵심 오류가 창의 목적에 영향을 주지 않음 | 구조화된 증거를 남기고 다음 시나리오로 갑니다. |

분류되지 않은 오류는 `Abort`입니다. 복구된 오류도 실패 또는 기능 저하 관찰이며, 조용히 통과로 계산하지 않습니다.

## TWDD의 자리

| 질문 | 주된 방법 |
|---|---|
| 제품이 무엇을 의미하고 어떻게 동작해야 하는가? | [IDD](https://github.com/SoliEstre/idd)는 격리된 구현으로 제품 의미를 발견합니다. |
| 합의된 동작을 어떻게 고정하고 확인하는가? | TDD와 Contract-first가 승인된 동작과 불변조건을 테스트로 표현합니다. |
| 실제 검증 기회가 드물 때 어떻게 안전하게 배우는가? | TWDD가 희소한 창을 준비·실행·관찰·리플레이합니다. |

세 방법은 함께 쓸 수 있습니다. IDD로 동작을 발견하고, 테스트로 계약한 뒤, TWDD로 희소한 실환경 검증을 수행하고, 모든 발견을 오프라인 회귀 테스트에 추가할 수 있습니다.

세 방법의 관계는 공개 IDD 저장소에서 기준 원본으로 관리하는 [한국어 TDD · IDD · TWDD 비교 인포그래픽](https://github.com/SoliEstre/idd/blob/main/assets/social/idd-twdd-tdd-comparison-x.png) 또는 [영문판](https://github.com/SoliEstre/idd/blob/main/assets/social/idd-twdd-tdd-comparison-x-en.png)에서 한눈에 볼 수 있습니다.

## TWDD를 고려할 때

- 실제 테스트가 일정, 희소 장비, 파트너 또는 비싼 장기 실행에 의존합니다.
- 한 번의 창에서 여러 시나리오를 관찰해야 합니다.
- 비핵심 실패를 강한 안전 한도를 약화하지 않고 격리할 수 있습니다.
- 입력·결정·출력·예외·외부 응답을 리플레이용으로 수집할 수 있습니다.

안전하지 않거나 되돌릴 수 없는 경계를 넘겨 실행을 계속하는 근거로 TWDD를 사용하지 않습니다. 결제, 권한, 파괴적 데이터 변경, 규제 행위와 같은 고영향 작업은 실제 실행 전에 명시적 계약, 도메인 통제, 한도와 kill switch가 필요합니다.

## 먼저 읽을 문서

- [TWDD란 무엇인가](docs/ko/what-is-twdd.md)
- [작업 방법](docs/ko/method.md)
- [안전과 오류 정책](docs/ko/safety.md)
- [에이전트 스킬과 플러그인 지원](docs/ko/skills.md)
- [테스트 창 Manifest](docs/ko/manifest.md)
- [IDD·TDD와의 관계](docs/ko/relationship.md)
- [연구 근거](docs/ko/evidence.md)
- [프로젝트 상태](docs/ko/status.md)
- [호스팅 정책](docs/ko/hosting.md)

## 에이전트에서 사용하기

기준 [`skills/twdd/SKILL.md`](skills/twdd/SKILL.md)는 Codex, Claude Code와 Gemini CLI용으로 함께 패키징합니다. Claude Code에서는 이 저장소에서 바로 설치할 수 있습니다.

```text
/plugin marketplace add SoliEstre/twdd
/plugin install twdd@twdd
```

그다음 `/twdd:twdd`로 호출하거나 희소한 시장·하드웨어·현장·파트너·장기 검증 창을 설명합니다. 전체 플랫폼과 현재 배포 한계는 [에이전트 스킬과 플러그인 지원](docs/ko/skills.md)에 정리했습니다.

## 현재 상태

이 저장소에는 공개 연구 초안과 초기 에이전트 스킬이 있습니다. 검증된 표준, 안정된 도구 체계, 첫 실행 성공 보장이 아닙니다. 명칭과 조합도 제안 단계입니다. TWDD가 재시험 횟수를 줄이거나 품질을 높인다는 통제 파일럿 근거는 아직 공개하지 않았습니다.

프로젝트가 소유한 자료는 [MIT 라이선스](LICENSE)로 제공합니다. 링크한 제3자 자료에는 각 자료의 조건이 그대로 적용됩니다.
