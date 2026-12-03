import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {
  reviewedBiogenicCarbonV1,
  validateBiogenicCarbonAccountingCase,
  validateBiogenicCarbonAccountingFacts,
  evaluateBiogenicCarbonAccountingCase,
} from './biogenic-carbon-accounting-case.mjs';
import { caseInputSha256, validateCasePublication } from './case-publication.mjs';

const spec = JSON.parse(
  fs.readFileSync(new URL('../knowledge/cases/biogenic-carbon-accounting-v1.json', import.meta.url), 'utf8'),
);
const publication = JSON.parse(
  fs.readFileSync(new URL('../knowledge/cases/biogenic-carbon-accounting-v1.publication.json', import.meta.url), 'utf8'),
);
const climateSpec = JSON.parse(
  fs.readFileSync(new URL('../knowledge/cases/climate-metrics-v1.json', import.meta.url), 'utf8'),
);
const catalog = JSON.parse(
  fs.readFileSync(new URL('../knowledge/catalog.json', import.meta.url), 'utf8'),
);

test('biogenic-carbon-accounting-v1 canonical input validates cleanly, matches SHA-256 lock, and matches climate-metrics Joos 2013 IRF verbatim', () => {
  assert.deepEqual(validateBiogenicCarbonAccountingCase(spec), []);
  assert.deepEqual(validateBiogenicCarbonAccountingFacts(spec), []);
  assert.deepEqual(spec, reviewedBiogenicCarbonV1);
  assert.equal(publication.approvedInputSha256, caseInputSha256(spec));

  // Cross-file Joos et al. (2013) IRF lock against unmodified climate-metrics-v1.json
  assert.equal(spec.irfCo2Parameters.a0, climateSpec.facts.a0.value);
  assert.equal(spec.irfCo2Parameters.terms[0].weight, climateSpec.facts.a1.value);
  assert.equal(spec.irfCo2Parameters.terms[1].weight, climateSpec.facts.a2.value);
  assert.equal(spec.irfCo2Parameters.terms[2].weight, climateSpec.facts.a3.value);
  assert.equal(spec.irfCo2Parameters.terms[0].tauYears, climateSpec.facts.tau1.value);
  assert.equal(spec.irfCo2Parameters.terms[1].tauYears, climateSpec.facts.tau2.value);
  assert.equal(spec.irfCo2Parameters.terms[2].tauYears, climateSpec.facts.tau3.value);
});

test('biogenic-carbon-accounting-v1 exact static balances, mixed-convention trap, and full Joos 2013 dynamic tables (TH=100 and TH=500)', () => {
  const res = evaluateBiogenicCarbonAccountingCase(spec);
  assert.equal(res.biogenicCarbonKg.exact, '480');
  assert.equal(res.biogenicCO2StoichiometricKg.exact, '1760');
  assert.equal(res.fossilTotalKgCO2.exact, '300');

  // 0/0 vs -1/+1 exact cradle-to-grave agreement
  assert.equal(res.staticZeroZero.cradleToGateKgCO2.exact, '240');
  assert.equal(res.staticZeroZero.endOfLifeKgCO2.exact, '60');
  assert.equal(res.staticZeroZero.cradleToGraveKgCO2.exact, '300');

  assert.equal(res.staticMinusOnePlusOne.cradleToGateKgCO2.exact, '-1520');
  assert.equal(res.staticMinusOnePlusOne.endOfLifeKgCO2.exact, '1820');
  assert.equal(res.staticMinusOnePlusOne.cradleToGraveKgCO2.exact, '300');
  assert.equal(res.staticConventionsAgreeCradleToGrave, true);

  // Mixed-convention error (-1/+1 upstream + 0/0 downstream -> phantom -1760)
  assert.equal(res.mixedConventionError.cradleToGraveKgCO2.exact, '-1460');
  assert.equal(res.mixedConventionError.phantomErrorKgCO2.exact, '-1760');

  // Dynamic TH=100 vs TH=500 Joos 2013 IRF checks
  assert.equal(res.dynamic.th100.referenceIntegralYr, '52.355389');
  assert.equal(res.dynamic.th500.referenceIntegralYr, '183.637518');

  // All 5 TH=100 storage durations
  assert.equal(res.dynamic.th100.storage.t0.totalLifecycleKgCO2e, '300.00');
  assert.equal(res.dynamic.th100.storage.t20.totalLifecycleKgCO2e, '17.64');
  assert.equal(res.dynamic.th100.storage.t50.totalLifecycleKgCO2e, '-442.57');
  assert.equal(res.dynamic.th100.storage.t80.totalLifecycleKgCO2e, '-981.25');
  assert.equal(res.dynamic.th100.storage.t100.relativeForcingFactor, '-1.000000');
  assert.equal(res.dynamic.th100.storage.t100.totalLifecycleKgCO2e, '-1460.00');

  // All 5 TH=500 storage durations (including t_s=100 sign flip from -1460.00 to +22.96)
  assert.equal(res.dynamic.th500.storage.t0.totalLifecycleKgCO2e, '300.00');
  assert.equal(res.dynamic.th500.storage.t20.totalLifecycleKgCO2e, '245.95');
  assert.equal(res.dynamic.th500.storage.t50.totalLifecycleKgCO2e, '163.66');
  assert.equal(res.dynamic.th500.storage.t80.totalLifecycleKgCO2e, '79.80');
  assert.equal(res.dynamic.th500.storage.t100.relativeForcingFactor, '-0.157410');
  assert.equal(res.dynamic.th500.storage.t100.biogenicEquivKgCO2e, '-277.04');
  assert.equal(res.dynamic.th500.storage.t100.totalLifecycleKgCO2e, '22.96');
  assert.equal(res.dynamic.t100SignFlipBetweenTH100AndTH500, true);

  // Delayed regrowth (release t=0, uptake t=50 yr) adds positive radiative forcing
  assert.equal(res.dynamic.th100.delayedRegrowth50Yr.relativeForcingFactor, '0.421916');
  assert.equal(res.dynamic.th100.delayedRegrowth50Yr.biogenicEquivKgCO2e, '742.57');
  assert.equal(res.dynamic.th100.delayedRegrowth50Yr.totalLifecycleKgCO2e, '1042.57');
  assert.equal(res.dynamic.th500.delayedRegrowth50Yr.relativeForcingFactor, '0.077468');
  assert.equal(res.dynamic.th500.delayedRegrowth50Yr.biogenicEquivKgCO2e, '136.34');
  assert.equal(res.dynamic.th500.delayedRegrowth50Yr.totalLifecycleKgCO2e, '436.34');
});

test('biogenic-carbon-accounting-v1 rejects tampered inputs and unknown fields', () => {
  const tampered = structuredClone(spec);
  tampered.product.biogenicCarbonKg = '500';
  assert.ok(validateBiogenicCarbonAccountingCase(tampered).length > 0);
  assert.throws(() => evaluateBiogenicCarbonAccountingCase(tampered), TypeError);

  const extraField = { ...spec, extra: true };
  assert.ok(validateBiogenicCarbonAccountingCase(extraField).some((e) => e.includes('unrecognized')));
});

test('biogenic-carbon-accounting-v1 publication round-trip matches canonical catalog claims', () => {
  assert.deepEqual(validateCasePublication(spec, publication, catalog), []);
});
