import { isDeepStrictEqual } from 'node:util';
import { add, decimal, divide, exactResult, multiply, rational, subtract } from './exact-rational.mjs';

const zero = rational(0n);
const one = rational(1n);

export const reviewedSystemModelTrioV1 = {
  caseId: 'CASE-SYSTEM-MODEL-TRIO',
  version: '1.0.0',
  model: 'four-process-aluminum-scrap-system-models-v1',
  createdAt: '2026-12-02',
  status: 'hypothetical-teaching-model',
  numericProvenanceDefault: 'Author stipulations. Every matrix coefficient, price ratio, recovery yield, and direct CO2 emission factor is an author-constructed teaching input illustrating structural differences among Cut-off [100:0], APOS (70/30), and Consequential (constrained scrap market) system models; no input is a measured industry dataset or a replay of ecoinvent software.',
  units: {
    material: 'kg',
    service: 'unit',
    emissions: 'kg CO2',
    revenue: 'arbitrary currency unit (CU)',
  },
  activities: [
    {
      id: 'primary-aluminum',
      label: 'Primary aluminum smelting',
      referenceOutput: '1 kg primary aluminum',
      directCO2Kg: '10',
    },
    {
      id: 'scrap-remelt',
      label: 'Aluminum scrap remelting',
      referenceOutput: '1 kg scrap processed (yielding 0.75 kg secondary aluminum)',
      directCO2Kg: '1.5',
    },
    {
      id: 'product-a',
      label: 'Product A (virgin-input, high-scrap-supply component)',
      referenceOutput: '1 unit Product A (consumes 1.0 kg primary aluminum; supplies 0.8 kg recoverable scrap)',
      directCO2Kg: '1.2',
    },
    {
      id: 'product-b',
      label: 'Product B (high-recycled-content component)',
      referenceOutput: '1 unit Product B (consumes 0.2 kg primary aluminum and 0.8 kg secondary aluminum; no recoverable scrap modeled)',
      directCO2Kg: '1.5',
    },
  ],
  physicalParameters: {
    productAPrimaryAlKg: '1',
    productAScrapOutputKg: '0.8',
    remeltSecondaryAlYieldKgPerKgScrap: '0.75',
    productBPrimaryAlKg: '0.2',
    productBSecondaryAlKg: '0.8',
    closedBasketProductAUnits: '1',
    closedBasketProductBUnits: '0.75',
  },
  aposAllocation: {
    jointActivity: 'Product A + 0.8 kg scrap remelt (yielding 1 unit Product A and 0.6 kg secondary aluminum)',
    revenueProductACU: '7',
    revenueSecondaryAlBundleCU: '3',
    shareProductA: '0.7',
    shareSecondaryAl: '0.3',
  },
  consequentialAssumptions: {
    scrapMarketStatus: 'constrained (inelastic supply fixed by Product A output)',
    marginalAluminumSupplier: 'primary-aluminum',
    substitutionRatioKgPrimaryPerKgSecondary: '1',
    diversionRule: 'Each 1 kg of secondary aluminum demanded by Product B diverts constrained scrap-derived metal from another user, triggering 1 kg marginal primary aluminum production; each 0.8 kg scrap supplied by Product A undergoes remelting and displaces 0.6 kg marginal primary aluminum.',
  },
  premises: [
    'All four unit processes are linear with zero background loops outside the 4x4 system.',
    'Direct emissions track a single elementary flow (kg CO2) with no characterization weighting or uncertainty range.',
    'The closed physical reference basket (1 unit Product A + 0.75 unit Product B) exactly matches internal secondary aluminum production (0.6 kg) with internal secondary aluminum demand (0.75 * 0.8 = 0.6 kg), requiring zero external scrap import or export.',
    'This teaching model isolates system-model linking rules (Cut-off, APOS, Consequential) while holding underlying physical process inventories strictly identical across all three models.',
  ],
};

function shapeOf(value) {
  if (Array.isArray(value)) return Object.freeze([shapeOf(value[0])]);
  if (value !== null && typeof value === 'object') {
    return Object.freeze(Object.fromEntries(Object.entries(value).map(([k, v]) => [k, shapeOf(v)])));
  }
  return null;
}

export const systemModelTrioInputShape = shapeOf(reviewedSystemModelTrioV1);

export function validateSystemModelTrioCase(spec) {
  if (spec === null || typeof spec !== 'object' || Array.isArray(spec)) {
    return ['system model trio: must be a case object'];
  }
  const errors = Object.entries(reviewedSystemModelTrioV1).flatMap(([key, expected]) =>
    isDeepStrictEqual(spec[key], expected) ? [] : [`system model trio.${key}: must match the fixed v1 inputs`],
  );
  if (Reflect.ownKeys(spec).some(key => !Object.hasOwn(reviewedSystemModelTrioV1, key))) {
    errors.push('system model trio: unrecognized input field');
  }
  return errors;
}

export function validateSystemModelTrioFacts(spec) {
  return validateSystemModelTrioCase(spec);
}

function solveLinear(A, f) {
  const n = A.length;
  const M = A.map((row, i) => [...row, f[i]]);
  for (let col = 0; col < n; col++) {
    let pivot = col;
    while (pivot < n && M[pivot][col][0] === 0n) pivot++;
    if (pivot === n) throw new Error('system model trio: singular technosphere matrix');
    if (pivot !== col) [M[col], M[pivot]] = [M[pivot], M[col]];
    const pv = M[col][col];
    for (let j = col; j <= n; j++) M[col][j] = divide(M[col][j], pv);
    for (let i = 0; i < n; i++) {
      if (i === col || M[i][col][0] === 0n) continue;
      const factor = M[i][col];
      for (let j = col; j <= n; j++) {
        M[i][j] = subtract(M[i][j], multiply(factor, M[col][j]));
      }
    }
  }
  return M.map(row => row[n]);
}

function dot(u, v) {
  return u.reduce((acc, val, i) => add(acc, multiply(val, v[i])), zero);
}

function neg(x) {
  return subtract(zero, x);
}

function solveModel(A, b, fA, fB, fClosed) {
  const sA = solveLinear(A, fA);
  const sB = solveLinear(A, fB);
  const sClosed = solveLinear(A, fClosed);
  const gA = dot(b, sA);
  const gB = dot(b, sB);
  const gClosed = dot(b, sClosed);
  const deltaBMinusA = subtract(gB, gA);
  return {
    productACO2Kg: exactResult(gA),
    productBCO2Kg: exactResult(gB),
    differenceBMinusACO2Kg: exactResult(deltaBMinusA),
    closedBasketCO2Kg: exactResult(gClosed),
    preferredProduct: deltaBMinusA[0] < 0n ? 'Product B' : deltaBMinusA[0] > 0n ? 'Product A' : 'Tie',
    scalingProductA: sA.map(v => exactResult(v)),
    scalingProductB: sB.map(v => exactResult(v)),
    scalingClosedBasket: sClosed.map(v => exactResult(v)),
  };
}

export function evaluateSystemModelTrioCase(spec) {
  const errors = validateSystemModelTrioCase(spec);
  if (errors.length) throw new TypeError(errors.join('\n'));

  const bPrim = decimal(spec.activities[0].directCO2Kg);
  const bRemelt = decimal(spec.activities[1].directCO2Kg);
  const bProdA = decimal(spec.activities[2].directCO2Kg);
  const bProdB = decimal(spec.activities[3].directCO2Kg);
  const bBase = [bPrim, bRemelt, bProdA, bProdB];

  const p = spec.physicalParameters;
  const aPrim = decimal(p.productAPrimaryAlKg);
  const aScrap = decimal(p.productAScrapOutputKg);
  const yRemelt = decimal(p.remeltSecondaryAlYieldKgPerKgScrap);
  const bPrimIn = decimal(p.productBPrimaryAlKg);
  const bSecIn = decimal(p.productBSecondaryAlKg);
  const closedA = decimal(p.closedBasketProductAUnits);
  const closedB = decimal(p.closedBasketProductBUnits);

  const secondaryProducedPerA = multiply(aScrap, yRemelt);
  const closedSecondarySupply = multiply(closedA, secondaryProducedPerA);
  const closedSecondaryDemand = multiply(closedB, bSecIn);
  if (subtract(closedSecondarySupply, closedSecondaryDemand)[0] !== 0n) {
    throw new Error('system model trio: closed basket secondary aluminum supply and demand do not balance');
  }

  // Exact physical emissions of closed basket computed directly from raw process outputs:
  // primary Al needed = closedA*aPrim + closedB*bPrimIn; scrap remelted = closedA*aScrap
  const directPhysicalClosed = add(
    add(multiply(add(multiply(closedA, aPrim), multiply(closedB, bPrimIn)), bPrim), multiply(multiply(closedA, aScrap), bRemelt)),
    add(multiply(closedA, bProdA), multiply(closedB, bProdB)),
  );

  const fA = [zero, zero, one, zero];
  const fB = [zero, zero, zero, one];
  const fClosed = [zero, zero, closedA, closedB];

  // 1) Cut-off [100:0]
  const A_cutoff = [
    [one, zero, neg(aPrim), neg(bPrimIn)],
    [zero, yRemelt, zero, neg(bSecIn)],
    [zero, zero, one, zero],
    [zero, zero, zero, one],
  ];
  const cutoff = solveModel(A_cutoff, bBase, fA, fB, fClosed);

  // 2) APOS (70/30 revenue allocation on expanded joint activity {ProdA + 0.8 Remelt})
  const revA = decimal(spec.aposAllocation.revenueProductACU);
  const revSec = decimal(spec.aposAllocation.revenueSecondaryAlBundleCU);
  const revTotal = add(revA, revSec);
  const alphaA = divide(revA, revTotal);
  const alphaSec = divide(revSec, revTotal);
  const directJoint = add(bProdA, multiply(aScrap, bRemelt));
  const b_apos = [
    bPrim,
    divide(multiply(alphaSec, directJoint), secondaryProducedPerA),
    multiply(alphaA, directJoint),
    bProdB,
  ];
  const A_apos = [
    [one, divide(multiply(alphaSec, neg(aPrim)), secondaryProducedPerA), multiply(alphaA, neg(aPrim)), neg(bPrimIn)],
    [zero, one, zero, neg(bSecIn)],
    [zero, zero, one, zero],
    [zero, zero, zero, one],
  ];
  const apos = solveModel(A_apos, b_apos, fA, fB, fClosed);

  // 3) Consequential (constrained scrap market, marginal Al = Primary Al)
  const subRatio = decimal(spec.consequentialAssumptions.substitutionRatioKgPrimaryPerKgSecondary);
  const displacedPrimPerKgScrap = multiply(yRemelt, subRatio);
  const marginalPrimForB = add(bPrimIn, multiply(bSecIn, subRatio));
  const A_conseq = [
    [one, displacedPrimPerKgScrap, neg(aPrim), neg(marginalPrimForB)],
    [zero, one, neg(aScrap), zero],
    [zero, zero, one, zero],
    [zero, zero, zero, one],
  ];
  const consequential = solveModel(A_conseq, bBase, fA, fB, fClosed);

  // Verify exact conservation across all three models
  const allConserveClosedBasket =
    cutoff.closedBasketCO2Kg.exact === exactResult(directPhysicalClosed).exact &&
    apos.closedBasketCO2Kg.exact === exactResult(directPhysicalClosed).exact &&
    consequential.closedBasketCO2Kg.exact === exactResult(directPhysicalClosed).exact;

  if (!allConserveClosedBasket) {
    throw new Error('system model trio: closed-basket conservation check failed');
  }

  return {
    secondaryProducedPerProductAKg: exactResult(secondaryProducedPerA),
    closedBasketSecondaryAlBalanceKg: exactResult(closedSecondarySupply),
    directPhysicalClosedBasketCO2Kg: exactResult(directPhysicalClosed),
    allThreeModelsConserveClosedBasket: allConserveClosedBasket,
    cutoff,
    apos,
    consequential,
    rankingSpreadProductACO2Kg: exactResult(subtract(decimal(cutoff.productACO2Kg.exact), decimal(consequential.productACO2Kg.exact))),
    rankingSpreadProductBCO2Kg: exactResult(subtract(decimal(consequential.productBCO2Kg.exact), decimal(cutoff.productBCO2Kg.exact))),
  };
}
