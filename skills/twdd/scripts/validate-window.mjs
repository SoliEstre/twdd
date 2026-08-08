import { readFileSync } from 'node:fs';
import { isAbsolute, normalize, resolve } from 'node:path';

const path = resolve(process.argv[2] ?? 'twdd-window.json');
const failures = [];
const placeholderPattern = /^(?:tbd|todo|unknown|named (?:human|owner|operator)|accountable human|policy reference)$/i;

function requireString(value, field, { rejectPlaceholder = false } = {}) {
  if (typeof value !== 'string' || value.trim() === '') {
    failures.push(`${field} must be a non-empty string`);
    return;
  }
  if (rejectPlaceholder && (placeholderPattern.test(value.trim()) || /[<>]/.test(value))) {
    failures.push(`${field} must not contain a placeholder`);
  }
}

function requireNumber(value, field, { min = 0 } = {}) {
  if (typeof value !== 'number' || !Number.isFinite(value) || value < min) {
    failures.push(`${field} must be a finite number >= ${min}`);
  }
}

function requireStringArray(value, field, { nonEmpty = false, paths = false } = {}) {
  if (!Array.isArray(value)) {
    failures.push(`${field} must be an array`);
    return;
  }
  if (nonEmpty && value.length === 0) failures.push(`${field} must contain at least one entry`);
  value.forEach((entry, index) => {
    requireString(entry, `${field}[${index}]`, { rejectPlaceholder: true });
    if (paths && typeof entry === 'string') {
      const normalized = normalize(entry);
      if (isAbsolute(entry) || normalized === '..' || normalized.startsWith(`..\\`) || normalized.startsWith('../')) {
        failures.push(`${field}[${index}] must be a repository-relative path without traversal`);
      }
    }
  });
}

function parseInstant(value, field) {
  requireString(value, field);
  const rfc3339 = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d+)?(?:Z|[+-]\d{2}:\d{2})$/;
  if (typeof value === 'string' && !rfc3339.test(value)) failures.push(`${field} must use RFC 3339 date-time syntax`);
  const instant = Date.parse(value);
  if (!Number.isFinite(instant)) failures.push(`${field} must be a valid RFC 3339 timestamp`);
  return instant;
}

let data;
try {
  data = JSON.parse(readFileSync(path, 'utf8'));
} catch (error) {
  console.error(`result=FAIL file=${path}`);
  console.error(`- cannot read valid JSON: ${error.message}`);
  process.exit(1);
}

requireString(data.manifest_version, 'manifest_version');
requireString(data.window_id, 'window_id', { rejectPlaceholder: true });
if (!['planned', 'armed'].includes(data.status)) failures.push('status must be "planned" or "armed" before execution');
requireString(data.objective, 'objective', { rejectPlaceholder: true });

const opensAt = parseInstant(data.availability?.opens_at, 'availability.opens_at');
const closesAt = parseInstant(data.availability?.closes_at, 'availability.closes_at');
requireNumber(data.availability?.expected_duration_minutes, 'availability.expected_duration_minutes', { min: 1 });
if (Number.isFinite(opensAt) && Number.isFinite(closesAt)) {
  if (opensAt >= closesAt) failures.push('availability.opens_at must be earlier than availability.closes_at');
  const actualDuration = (closesAt - opensAt) / 60000;
  if (actualDuration !== data.availability?.expected_duration_minutes) {
    failures.push('availability.expected_duration_minutes must equal the timestamp interval');
  }
}

const stopAt = parseInstant(data.stopping_rule?.stop_starting_new_scenarios_at, 'stopping_rule.stop_starting_new_scenarios_at');
requireNumber(data.stopping_rule?.shutdown_buffer_minutes, 'stopping_rule.shutdown_buffer_minutes', { min: 1 });
requireString(data.stopping_rule?.completion_condition, 'stopping_rule.completion_condition', { rejectPlaceholder: true });
if (Number.isFinite(opensAt) && Number.isFinite(closesAt) && Number.isFinite(stopAt)) {
  if (stopAt <= opensAt || stopAt >= closesAt) failures.push('stopping_rule.stop_starting_new_scenarios_at must fall inside the window');
  const actualBuffer = (closesAt - stopAt) / 60000;
  if (actualBuffer < data.stopping_rule?.shutdown_buffer_minutes) {
    failures.push('stopping_rule must reserve at least shutdown_buffer_minutes before closes_at');
  }
}

if (!Array.isArray(data.scenarios) || data.scenarios.length === 0) {
  failures.push('scenarios must contain at least one entry');
}
const orders = new Set();
const scenarioIds = new Set();
let plannedScenarioMinutes = 0;
for (const [index, scenario] of (Array.isArray(data.scenarios) ? data.scenarios : []).entries()) {
  requireString(scenario?.id, `scenarios[${index}].id`, { rejectPlaceholder: true });
  if (typeof scenario?.id === 'string') {
    if (scenarioIds.has(scenario.id)) failures.push(`scenarios[${index}].id must be unique`);
    scenarioIds.add(scenario.id);
  }
  requireNumber(scenario?.order, `scenarios[${index}].order`, { min: 1 });
  if (Number.isInteger(scenario?.order)) {
    if (orders.has(scenario.order)) failures.push(`scenarios[${index}].order must be unique`);
    orders.add(scenario.order);
  } else if (typeof scenario?.order === 'number') {
    failures.push(`scenarios[${index}].order must be an integer`);
  }
  requireNumber(scenario?.max_duration_minutes, `scenarios[${index}].max_duration_minutes`, { min: 1 });
  if (typeof scenario?.max_duration_minutes === 'number' && Number.isFinite(scenario.max_duration_minutes)) {
    plannedScenarioMinutes += scenario.max_duration_minutes;
  }
  requireStringArray(scenario?.preconditions, `scenarios[${index}].preconditions`, { nonEmpty: true });
  requireStringArray(scenario?.expected_observations, `scenarios[${index}].expected_observations`, { nonEmpty: true });
  requireStringArray(scenario?.dependencies, `scenarios[${index}].dependencies`);
  requireString(scenario?.independence_boundary, `scenarios[${index}].independence_boundary`, { rejectPlaceholder: true });
  requireString(scenario?.reset_proof, `scenarios[${index}].reset_proof`, { rejectPlaceholder: true });
}
for (const [index, scenario] of (Array.isArray(data.scenarios) ? data.scenarios : []).entries()) {
  for (const dependency of (Array.isArray(scenario?.dependencies) ? scenario.dependencies : [])) {
    if (!scenarioIds.has(dependency)) failures.push(`scenarios[${index}].dependencies references unknown scenario "${dependency}"`);
    if (dependency === scenario.id) failures.push(`scenarios[${index}].dependencies must not reference itself`);
  }
}
if (Number.isFinite(opensAt) && Number.isFinite(stopAt) && plannedScenarioMinutes > (stopAt - opensAt) / 60000) {
  failures.push('sum of scenario max_duration_minutes must fit before stop_starting_new_scenarios_at');
}

const hardBoundaryDecision = data.hard_boundary_review?.decision;
if (!['pending', 'approved', 'not-applicable'].includes(hardBoundaryDecision)) {
  failures.push('hard_boundary_review.decision must be "pending", "approved", or "not-applicable"');
}
requireString(data.hard_boundary_review?.decided_by, 'hard_boundary_review.decided_by', { rejectPlaceholder: true });
if (hardBoundaryDecision === 'pending') {
  if (data.hard_boundary_review?.decided_at !== null) failures.push('hard_boundary_review.decided_at must be null while pending');
  requireStringArray(data.hard_boundary_review?.evidence_paths, 'hard_boundary_review.evidence_paths', { paths: true });
} else {
  parseInstant(data.hard_boundary_review?.decided_at, 'hard_boundary_review.decided_at');
  requireStringArray(data.hard_boundary_review?.evidence_paths, 'hard_boundary_review.evidence_paths', { nonEmpty: true, paths: true });
}

requireStringArray(data.abort_invariants, 'abort_invariants', { nonEmpty: true });
if (data.error_policy?.unclassified !== 'abort') failures.push('error_policy.unclassified must be "abort"');
for (const response of ['abort', 'isolate', 'degrade', 'continue']) {
  requireStringArray(data.error_policy?.[response], `error_policy.${response}`, { nonEmpty: true });
}

if (!Array.isArray(data.side_effect_budgets) || data.side_effect_budgets.length === 0) {
  failures.push('side_effect_budgets must contain at least one enforced limit');
}
for (const [index, budget] of (Array.isArray(data.side_effect_budgets) ? data.side_effect_budgets : []).entries()) {
  requireString(budget?.name, `side_effect_budgets[${index}].name`, { rejectPlaceholder: true });
  requireNumber(budget?.limit, `side_effect_budgets[${index}].limit`);
  requireString(budget?.unit, `side_effect_budgets[${index}].unit`, { rejectPlaceholder: true });
  requireString(budget?.enforcement_point, `side_effect_budgets[${index}].enforcement_point`, { rejectPlaceholder: true });
  if (budget?.on_exhaustion !== 'abort') failures.push(`side_effect_budgets[${index}].on_exhaustion must be "abort"`);
}
const budgetNames = (Array.isArray(data.side_effect_budgets) ? data.side_effect_budgets : []).map((budget) => budget?.name);
if (new Set(budgetNames).size !== budgetNames.length) failures.push('side_effect_budgets names must be unique');

if (data.observability?.correlation_id !== 'required') failures.push('observability.correlation_id must be "required"');
if (data.observability?.clock !== 'monotonic_and_wall') failures.push('observability.clock must be "monotonic_and_wall"');
if (data.observability?.capacity_check !== 'required') failures.push('observability.capacity_check must be "required"');
for (const signal of ['logs', 'metrics', 'traces']) {
  requireStringArray(data.observability?.[signal], `observability.${signal}`, { nonEmpty: true });
}

requireStringArray(data.recovery?.checkpoints, 'recovery.checkpoints', { nonEmpty: true });
requireStringArray(data.recovery?.health_checks, 'recovery.health_checks', { nonEmpty: true });
requireString(data.recovery?.kill_switch?.owner, 'recovery.kill_switch.owner', { rejectPlaceholder: true });
requireString(data.recovery?.kill_switch?.mechanism, 'recovery.kill_switch.mechanism', { rejectPlaceholder: true });
const killSwitchRehearsedAt = parseInstant(data.recovery?.kill_switch?.last_rehearsed_at, 'recovery.kill_switch.last_rehearsed_at');
if (Number.isFinite(killSwitchRehearsedAt) && Number.isFinite(opensAt) && killSwitchRehearsedAt > opensAt) {
  failures.push('recovery.kill_switch.last_rehearsed_at must not be after the window opens');
}
if (data.recovery?.kill_switch?.independent_of_agent !== true) {
  failures.push('recovery.kill_switch.independent_of_agent must be true');
}

requireStringArray(data.evidence_paths, 'evidence_paths', { nonEmpty: true, paths: true });
if (!['fixture', 'simulator', 'record-replay'].includes(data.replay?.target)) {
  failures.push('replay.target must be "fixture", "simulator", or "record-replay"');
}
requireString(data.replay?.redaction_policy, 'replay.redaction_policy', { rejectPlaceholder: true });
requireString(data.decision_owner, 'decision_owner', { rejectPlaceholder: true });

const armDecision = data.arm_decision?.decision;
if (!['pending', 'arm', 'no-arm'].includes(armDecision)) {
  failures.push('arm_decision.decision must be "pending", "arm", or "no-arm"');
}
requireString(data.arm_decision?.decided_by, 'arm_decision.decided_by', { rejectPlaceholder: true });
if (armDecision === 'pending') {
  if (data.arm_decision?.decided_at !== null) failures.push('arm_decision.decided_at must be null while pending');
  requireStringArray(data.arm_decision?.evidence_paths, 'arm_decision.evidence_paths', { paths: true });
  if (data.status !== 'planned') failures.push('status must be "planned" while arm_decision is pending');
} else {
  const decidedAt = parseInstant(data.arm_decision?.decided_at, 'arm_decision.decided_at');
  if (Number.isFinite(decidedAt) && Number.isFinite(opensAt) && decidedAt > opensAt) {
    failures.push('arm_decision.decided_at must not be after the window opens');
  }
  requireStringArray(data.arm_decision?.evidence_paths, 'arm_decision.evidence_paths', { nonEmpty: true, paths: true });
  if (armDecision === 'arm' && data.status !== 'armed') failures.push('status must be "armed" when arm_decision is "arm"');
  if (armDecision === 'arm' && !['approved', 'not-applicable'].includes(hardBoundaryDecision)) {
    failures.push('arm_decision cannot be "arm" while hard_boundary_review is pending');
  }
  if (armDecision === 'no-arm' && data.status !== 'planned') failures.push('status must remain "planned" when arm_decision is "no-arm"');
}

console.log(`validator=twdd-window file=${path}`);
console.log('validator_scope=STRUCTURE_ONLY execution_authorization=NOT_GRANTED_BY_VALIDATOR');
if (failures.length) {
  console.error(`result=FAIL count=${failures.length}`);
  failures.forEach((failure) => console.error(`- ${failure}`));
  process.exit(1);
}
console.log(`result=PASS arm_decision=${armDecision}`);
