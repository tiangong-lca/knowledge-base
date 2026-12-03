import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {
  reviewedSystemModelTrioV1,
  validateSystemModelTrioCase,
  validateSystemModelTrioFacts,
  evaluateSystemModelTrioCase,
} from './system-model-trio-case.mjs';
import { caseInputSha256, validateCasePublication } from './case-publication.mjs';

const spec = JSON.parse(
  fs.readFileSync(new URL('../knowledge/cases/system-model-trio-v1.json', import.meta.url), 'utf8'),
);
const publication = JSON.parse(
  fs.readFileSync(new URL('../knowledge/cases/system-model-trio-v1.publication.json', import.meta.url), 'utf8'),
);
const catalog = JSON.parse(
  fs.readFileSync(new URL('../knowledge/catalog.json', import.meta.url), 'utf8'),
);

test('system-model-trio-v1 canonical input validates cleanly and matches fixed spec and SHA-256 lock', () => {
  assert.deepEqual(validateSystemModelTrioCase(spec), []);
  assert.deepEqual(validateSystemModelTrioFacts(spec), []);
  assert.deepEqual(spec, reviewedSystemModelTrioV1);
  assert.equal(publication.approvedInputSha256, caseInputSha256(spec));
});

test('system-model-trio-v1 exact rational solutions conserve closed physical basket while inverting product rankings', () => {
  const res = evaluateSystemModelTrioCase(spec);
  assert.equal(res.secondaryProducedPerProductAKg.exact, '0.6');
  assert.equal(res.closedBasketSecondaryAlBalanceKg.exact, '0.6');
  assert.equal(res.directPhysicalClosedBasketCO2Kg.exact, '15.025');
  assert.equal(res.allThreeModelsConserveClosedBasket, true);

  // Cut-off [100:0]: A=11.2, B=5.1, B-A=-6.1 (Product B preferred)
  assert.equal(res.cutoff.productACO2Kg.exact, '11.2');
  assert.equal(res.cutoff.productBCO2Kg.exact, '5.1');
  assert.equal(res.cutoff.differenceBMinusACO2Kg.exact, '-6.1');
  assert.equal(res.cutoff.closedBasketCO2Kg.exact, '15.025');
  assert.equal(res.cutoff.preferredProduct, 'Product B');

  // APOS (70/30): A=8.68, B=8.46, B-A=-0.22 (Product B marginally preferred)
  assert.equal(res.apos.productACO2Kg.exact, '8.68');
  assert.equal(res.apos.productBCO2Kg.exact, '8.46');
  assert.equal(res.apos.differenceBMinusACO2Kg.exact, '-0.22');
  assert.equal(res.apos.closedBasketCO2Kg.exact, '15.025');
  assert.equal(res.apos.preferredProduct, 'Product B');

  // Consequential (constrained scrap): A=6.4, B=11.5, B-A=+5.1 (Product A preferred)
  assert.equal(res.consequential.productACO2Kg.exact, '6.4');
  assert.equal(res.consequential.productBCO2Kg.exact, '11.5');
  assert.equal(res.consequential.differenceBMinusACO2Kg.exact, '5.1');
  assert.equal(res.consequential.closedBasketCO2Kg.exact, '15.025');
  assert.equal(res.consequential.preferredProduct, 'Product A');

  // Cross-model spreads
  assert.equal(res.rankingSpreadProductACO2Kg.exact, '4.8');
  assert.equal(res.rankingSpreadProductBCO2Kg.exact, '6.4');
});

test('system-model-trio-v1 rejects tampered inputs and unknown fields', () => {
  const tampered = structuredClone(spec);
  tampered.aposAllocation.revenueProductACU = '8';
  assert.ok(validateSystemModelTrioCase(tampered).length > 0);
  assert.throws(() => evaluateSystemModelTrioCase(tampered), TypeError);

  const extraField = { ...spec, hiddenNote: 'tamper' };
  assert.ok(validateSystemModelTrioCase(extraField).some(e => e.includes('unrecognized')));
});

test('system-model-trio-v1 publication round-trip matches canonical catalog claims', () => {
  assert.deepEqual(validateCasePublication(spec, publication, catalog), []);
});
