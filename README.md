<div align="center">
  <img src="assets/twdd-readme-banner.png" alt="TWDD — make one scarce test window teach you more" width="100%">

  # Test-Window-Driven Development

  **Make one scarce test window teach you more.**

  [![Status: Research Draft](https://img.shields.io/badge/status-research%20draft-F3C94A?style=flat-square&labelColor=121722)](docs/status.md)
  [![License: MIT](https://img.shields.io/badge/license-MIT-5AE0D0?style=flat-square&labelColor=121722)](LICENSE)
  [![Agent skill: 0.1.0 draft](https://img.shields.io/badge/agent%20skill-0.1.0--draft-F3C94A?style=flat-square&labelColor=121722)](docs/skills.md)
  [![Validate](https://img.shields.io/github/actions/workflow/status/SoliEstre/twdd/validate.yml?branch=main&style=flat-square&label=validate)](https://github.com/SoliEstre/twdd/actions/workflows/validate.yml)
  [![Pages](https://img.shields.io/github/actions/workflow/status/SoliEstre/twdd/pages.yml?branch=main&style=flat-square&label=pages)](https://twdd.estre.so/)

  [Introduction site](https://twdd.estre.so/) · [한국어](README.ko.md) · [Method](docs/method.md) · [Safety](docs/safety.md) · [AI specification](ai/twdd-spec.md)
</div>

## The problem

Some tests are easy to repeat. Others depend on a market session, a hardware rig, a field visit, a partner system, or a twelve-hour soak. One ordinary mistake can waste the whole opportunity, while the next real attempt may be a day or a week away.

TWDD is a research-stage method for this second kind of work. It prepares a scarce test window so a non-critical fault can be contained, the safe remainder can keep running, and every useful event becomes evidence for offline replay and repair.

> TWDD does not mean ignoring errors. It means deciding before the run which errors must stop everything and which can be isolated without crossing a safety boundary.

## The working loop

```text
Frame the Window → Preflight → Arm Guardrails → Run
                 → Contain / Degrade → Harvest Evidence
                 → Replay → Batch Repair → Revalidate
```

The live window is only one part of the method. Most leverage comes from preparing the run, preserving evidence, and converting live incidents into repeatable local tests.

## Four error responses

| Response | Use it when | What happens |
|---|---|---|
| `Abort` | Safety, money, authorization, data integrity, or legal limits may be crossed | Stop in a known-safe state and block further side effects. |
| `Isolate` | One component or scenario could contaminate the rest | Quarantine that unit and continue only independent scenarios. |
| `Degrade` | The core observation remains safe without an optional capability | Enter a declared reduced mode and record it. |
| `Continue` | An expected non-critical fault does not affect the objective | Record structured evidence and move to the next scenario. |

An unclassified error is `Abort`. A recovered error is still a failed or degraded observation; it is never silently counted as a pass.

## Where TWDD fits

| Question | Primary method |
|---|---|
| What should the product mean or do? | [IDD](https://github.com/SoliEstre/idd) can use isolated implementations to discover product meaning. |
| How should known behavior be fixed and checked? | TDD and contract-first development encode agreed behavior and invariants. |
| How do we learn safely when real validation is scarce? | TWDD prepares, runs, observes, and replays the scarce window. |

These methods can be composed. A team may discover behavior with IDD, contract it with tests, validate it through TWDD, and add every live finding to an offline regression suite.

See the canonical [English TDD · IDD · TWDD comparison infographic](https://github.com/SoliEstre/idd/blob/main/assets/social/idd-twdd-tdd-comparison-x-en.png) or its [Korean edition](https://github.com/SoliEstre/idd/blob/main/assets/social/idd-twdd-tdd-comparison-x.png), maintained once in the public IDD repository.

## Use TWDD when

- the real test depends on a schedule, scarce equipment, a partner, or an expensive long run;
- several scenarios must be observed during one window;
- non-critical failures can be isolated without weakening hard safety limits; and
- inputs, decisions, outputs, exceptions, and external responses can be captured for replay.

Do not use TWDD to justify continued operation across an unsafe or irreversible boundary. Payments, authorization, destructive data changes, regulated actions, and other high-impact effects still need explicit contracts, domain controls, limits, and kill switches before a live run.

## Start here

- [What TWDD is](docs/what-is-twdd.md)
- [The working method](docs/method.md)
- [Safety and error policy](docs/safety.md)
- [Agent skill and plugin support](docs/skills.md)
- [Test Window Manifest](docs/manifest.md)
- [Relationship to IDD and TDD](docs/relationship.md)
- [Research basis](docs/evidence.md)
- [Project status](docs/status.md)
- [Hosting policy](docs/hosting.md)

## Use it with an agent

The canonical [`skills/twdd/SKILL.md`](skills/twdd/SKILL.md) is packaged for Codex, Claude Code, and Gemini CLI. Claude Code can install it directly from this repository:

```text
/plugin marketplace add SoliEstre/twdd
/plugin install twdd@twdd
```

Then invoke `/twdd:twdd` or describe a scarce market, hardware, field, partner, or long-running validation window. See [agent skill and plugin support](docs/skills.md) for all platforms and current distribution limits.

## Current status

This repository contains a public research draft and an initial agent skill, not a validated standard, stable toolchain, or guarantee of first-run success. The name and composition are proposals. The project has not yet published controlled pilot evidence showing that TWDD reduces retest count or improves quality.

Project-owned material is available under the [MIT License](LICENSE). Linked third-party publications retain their own terms.
