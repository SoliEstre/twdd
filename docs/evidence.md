# Research basis

TWDD is a new project proposal assembled from established engineering ideas. This page records relevant antecedents; it does not claim that those sources define or validate TWDD as a whole.

## Relevant precedents

| Area | What it contributes | Source |
|---|---|---|
| Salvaging test windows | A 1998 diagnostics paper explicitly studies continuing to use later test windows after the first error instead of abandoning them. Its BIST context is narrower than software delivery, but the information-salvage problem is directly relevant. | Jacob Savir, [“Salvaging Test Windows in BIST Diagnostics”](https://doi.org/10.1109/12.675718) |
| Design of experiments | Experimental design seeks maximum information with minimum runs, time, and money. TWDD borrows the information-per-window framing, not a specific statistical design. | NIST, [Process Improvement](https://www.itl.nist.gov/div898/handbook/pri/pri.htm) and [Objectives of experimental design](https://www.itl.nist.gov/div898/handbook/pri/section1/pri11.htm) |
| Combinatorial testing | Covering interactions can increase fault-detection strength without enumerating every combination. | NIST, [Combinatorial Testing](https://www.nist.gov/programs-projects/combinatorial-testing) |
| Test prioritization | Earlier detection of important faults can improve the value of a constrained test sequence. | Elbaum, Rothermel, Kanduri, and Malishevsky, [Selecting a Cost-Effective Test Case Prioritization Technique](https://doi.org/10.1002/stvr.310) |
| Resilience patterns | Bulkheads, bounded retries, and circuit breakers provide containment patterns. They do not justify continuing through a hard safety boundary. | Microsoft Azure Architecture Center: [Bulkhead](https://learn.microsoft.com/en-us/azure/architecture/patterns/bulkhead), [Transient fault handling](https://learn.microsoft.com/en-us/azure/architecture/best-practices/transient-faults), [Circuit Breaker](https://learn.microsoft.com/en-us/azure/architecture/patterns/circuit-breaker) |
| Event history and replay | An append-only event history can support reconstruction and additional projections, with consistency and privacy tradeoffs. | Microsoft Azure Architecture Center, [Event Sourcing](https://learn.microsoft.com/en-us/azure/architecture/patterns/event-sourcing) |
| Record and replay | Practical system record/replay research shows how executions can be captured and reproduced, while also documenting overhead and environment limits. | O’Callahan et al., [Engineering Record And Replay For Deployability](https://www.usenix.org/system/files/conference/atc17/atc17-o_callahan.pdf) |
| Observability | Traces, metrics, logs, and baggage provide complementary evidence and correlation mechanisms. | OpenTelemetry, [Signals](https://opentelemetry.io/docs/concepts/signals/) and [Baggage](https://opentelemetry.io/docs/concepts/signals/baggage/) |
| Experiment stop conditions | Fault-injection systems treat stop conditions and monitoring as first-class safety controls. | AWS, [Fault Injection Service](https://docs.aws.amazon.com/fis/latest/userguide/what-is.html) and [Stop conditions](https://docs.aws.amazon.com/fis/latest/userguide/stop-conditions.html) |
| High-impact trading controls | Market access and exchange rules illustrate why automated orders need pre-set limits, rejection controls, mass cancellation, and emergency stops. | SEC, [Market Access Rule FAQ](https://www.sec.gov/rules-regulations/staff-guidance/trading-markets-frequently-asked-questions/divisionsmarketregfaq-0); KRX, [Derivatives Market Business Regulation](https://global.krx.co.kr/contents/GLB/02/0201/0201040901/Derivatives_Market_Business_Regulation%28eng%29.pdf) |

## What remains unproven

- that TWDD lowers the number of real-world retests;
- that it improves quality or delivery time compared with an appropriate baseline;
- that its four-response error policy is consistent across domains;
- that record/replay fidelity is sufficient for each target system; and
- that the name “Test-Window-Driven Development” is unique in all prior practice.

The project should evaluate these claims through predeclared pilots and publish negative results as well as positive ones.

[Project status](status.md) · [한국어](ko/evidence.md)
