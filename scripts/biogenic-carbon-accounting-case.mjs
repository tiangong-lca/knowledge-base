import { isDeepStrictEqual } from 'node:util';
import { add, decimal, divide, exactResult, multiply, subtract } from './exact-rational.mjs';

export const reviewedBiogenicCarbonV1 = {
  caseId: 'CASE-BIOGENIC-CARBON-ACCOUNTING',
  version: '1.0.0',
  model: 'stylized-timber-beam-biogenic-accounting-v1',
  createdAt: '2026-12-03',
  status: 'hypothetical-teaching-model',
  numericProvenanceDefault: 'Author-stipulated timber-beam teaching parameters combined with Joos et al. (2013) multi-exponential CO2 impulse response coefficients (verified in the existing climate-metrics primary-source record). Static balances use exact rational arithmetic; dynamic fixed-horizon integrals use IEEE-754 double-precision expm1 rounded to explicit display precision.',
  units: {
    mass: 'kg',
    emissions: 'kg CO2',
    dynamicEmissions: 'kg CO2-eq',
    time: 'yr',
    factor: 'dimensionless',
  },
  product: {
    functionalUnit: '1 stylized structural timber beam delivered, used for storage duration t_s, and oxidized completely at end of life',
    dryMassKg: '960',
    biogenicCarbonFraction: '0.5',
    biogenicCarbonKg: '480',
    co2ToCMolarMassNumerator: '44',
    co2ToCMolarMassDenominator: '12',
    fossilUpstreamA1ToA3KgCO2: '240',
    fossilEndOfLifeC1ToC4KgCO2: '60',
  },
  irfCo2Parameters: {
    sourceNote: 'Joos et al. (2013) Table 5 multi-model mean CO2 IRF (a0 + sum a_i exp(-t/tau_i)); verified independently in climate-metrics-v1.json (not modified).',
    a0: '0.2173',
    terms: [
      { weight: '0.2240', tauYears: '394.4' },
      { weight: '0.2824', tauYears: '36.54' },
      { weight: '0.2763', tauYears: '4.304' },
    ],
  },
  dynamicScenarios: {
    horizonsYears: ['100', '500'],
    storageDurationsYears: ['0', '20', '50', '80', '100'],
    delayedRegrowthLagYears: '50',
  },
  premises: [
    'All fossil supply-chain emissions (240 kg CO2 cradle-to-gate + 60 kg CO2 end-of-life = 300 kg CO2) are treated as t = 0 reference pulses to isolate biogenic carbon conventions and timing.',
    'Using the standard integer stoichiometric ratio 44/12, complete oxidation converts 480 kg biogenic carbon to exactly 1,760 kg biogenic CO2; zero methane from anaerobic landfilling is modeled in this baseline check.',
    'Under fixed-horizon dynamic LCA (Levasseur et al. 2010), biogenic uptake at t = 0 (-U) and delayed oxidation at t = t_s (+U) yield relative cumulative radiative forcing factor f_delay(t_s, TH) = [I(max(0, TH - t_s)) - I(TH)] / I(TH).',
    'Under an illustrative instantaneous delayed-regrowth pulse (release +U at t = 0 followed by regrowth uptake -U at t = 50 yr), net cumulative radiative forcing factor is f_regrowth(50, TH) = [I(TH) - I(TH - 50)] / I(TH) > 0, demonstrating that biogenic carbon is not climate-neutral when regrowth lags emission (continuous regrowth distributed across years 0-50 yields a smaller but still strictly positive factor).',
    'No land-use-change soil carbon debt, albedo change, or non-CO2 greenhouse gases are included in this minimal arithmetic check.',
  ],
};

function shapeOf(value) {
  if (Array.isArray(value)) return Object.freeze([shapeOf(value[0])]);
  if (value !== null && typeof value === 'object') {
    return Object.freeze(Object.fromEntries(Object.entries(value).map(([k, v]) => [k, shapeOf(v)])));
  }
  return null;
}

export const biogenicCarbonAccountingInputShape = shapeOf(reviewedBiogenicCarbonV1);

export function validateBiogenicCarbonAccountingCase(spec) {
  if (spec === null || typeof spec !== 'object' || Array.isArray(spec)) {
    return ['biogenic carbon accounting: must be a case object'];
  }
  const errors = Object.entries(reviewedBiogenicCarbonV1).flatMap(([key, expected]) =>
    isDeepStrictEqual(spec[key], expected) ? [] : [`biogenic carbon accounting.${key}: must match the fixed v1 inputs`],
  );
  if (Reflect.ownKeys(spec).some(key => !Object.hasOwn(reviewedBiogenicCarbonV1, key))) {
    errors.push('biogenic carbon accounting: unrecognized input field');
  }
  return errors;
}

export function validateBiogenicCarbonAccountingFacts(spec) {
  return validateBiogenicCarbonAccountingCase(spec);
}

function integrateCo2Irf(T, a0, terms) {
  if (T <= 0) return 0;
  let sum = a0 * T;
  for (const { a, tau } of terms) {
    sum -= a * tau * Math.expm1(-T / tau);
  }
  return sum;
}

const fmt6 = n => n.toFixed(6);
const fmt2 = n => n.toFixed(2);

export function evaluateBiogenicCarbonAccountingCase(spec) {
  const errors = validateBiogenicCarbonAccountingCase(spec);
  if (errors.length) throw new TypeError(errors.join('\n'));

  const p = spec.product;
  const dryMass = decimal(p.dryMassKg);
  const cFrac = decimal(p.biogenicCarbonFraction);
  const cMass = multiply(dryMass, cFrac);
  if (subtract(cMass, decimal(p.biogenicCarbonKg))[0] !== 0n) {
    throw new Error('biogenic carbon accounting: dryMass * carbonFraction does not match biogenicCarbonKg');
  }

  const co2PerC = divide(decimal(p.co2ToCMolarMassNumerator), decimal(p.co2ToCMolarMassDenominator));
  const U = multiply(cMass, co2PerC); // exact 1760 kg CO2
  const eUp = decimal(p.fossilUpstreamA1ToA3KgCO2); // 240
  const eEol = decimal(p.fossilEndOfLifeC1ToC4KgCO2); // 60
  const eFossilTotal = add(eUp, eEol); // 300

  // 1) 0/0 convention
  const zeroZero = {
    cradleToGateKgCO2: exactResult(eUp),
    endOfLifeKgCO2: exactResult(eEol),
    cradleToGraveKgCO2: exactResult(eFossilTotal),
  };

  // 2) -1/+1 convention
  const m1p1Up = subtract(eUp, U); // -1520
  const m1p1Eol = add(eEol, U); // +1820
  const m1p1Total = add(m1p1Up, m1p1Eol); // +300
  const minusOnePlusOne = {
    cradleToGateKgCO2: exactResult(m1p1Up),
    endOfLifeKgCO2: exactResult(m1p1Eol),
    cradleToGraveKgCO2: exactResult(m1p1Total),
  };

  // 3) Mixed-convention error (-1/+1 upstream + 0/0 downstream -> phantom -1760 kg CO2!)
  const mixedTotal = add(m1p1Up, eEol); // -1460
  const phantomError = subtract(mixedTotal, eFossilTotal); // -1760
  const mixedConventionError = {
    cradleToGraveKgCO2: exactResult(mixedTotal),
    phantomErrorKgCO2: exactResult(phantomError),
  };

  // 4) Dynamic fixed-horizon radiative forcing (Joos 2013 IRF via expm1)
  const a0 = Number(spec.irfCo2Parameters.a0);
  const terms = spec.irfCo2Parameters.terms.map(t => ({ a: Number(t.weight), tau: Number(t.tauYears) }));
  const Unum = Number(exactResult(U).exact);
  const fossilNum = Number(exactResult(eFossilTotal).exact);

  const I100 = integrateCo2Irf(100, a0, terms);
  const I500 = integrateCo2Irf(500, a0, terms);

  function buildHorizonTable(TH, ITH) {
    const byStorage = {};
    for (const tsStr of spec.dynamicScenarios.storageDurationsYears) {
      const ts = Number(tsStr);
      const rem = Math.max(0, TH - ts);
      const Irem = integrateCo2Irf(rem, a0, terms);
      const fDelay = (Irem - ITH) / ITH;
      const bioEq = Unum * fDelay;
      const totalEq = fossilNum + bioEq;
      byStorage[`t${tsStr}`] = {
        storageYears: tsStr,
        remainingIntegralYr: fmt6(Irem),
        relativeForcingFactor: fmt6(fDelay),
        biogenicEquivKgCO2e: fmt2(bioEq),
        totalLifecycleKgCO2e: fmt2(totalEq),
      };
    }
    const lag = Number(spec.dynamicScenarios.delayedRegrowthLagYears);
    const IremReg = integrateCo2Irf(Math.max(0, TH - lag), a0, terms);
    const fReg = (ITH - IremReg) / ITH;
    const bioRegEq = Unum * fReg;
    const totalRegEq = fossilNum + bioRegEq;
    return {
      horizonYears: String(TH),
      referenceIntegralYr: fmt6(ITH),
      storage: byStorage,
      delayedRegrowth50Yr: {
        regrowthLagYears: String(lag),
        relativeForcingFactor: fmt6(fReg),
        biogenicEquivKgCO2e: fmt2(bioRegEq),
        totalLifecycleKgCO2e: fmt2(totalRegEq),
      },
    };
  }

  const th100 = buildHorizonTable(100, I100);
  const th500 = buildHorizonTable(500, I500);

  return {
    biogenicCarbonKg: exactResult(cMass),
    biogenicCO2StoichiometricKg: exactResult(U),
    fossilTotalKgCO2: exactResult(eFossilTotal),
    staticZeroZero: zeroZero,
    staticMinusOnePlusOne: minusOnePlusOne,
    staticConventionsAgreeCradleToGrave: zeroZero.cradleToGraveKgCO2.exact === minusOnePlusOne.cradleToGraveKgCO2.exact,
    mixedConventionError,
    dynamic: {
      th100,
      th500,
      t100SignFlipBetweenTH100AndTH500:
        Number(th100.storage.t100.totalLifecycleKgCO2e) < 0 && Number(th500.storage.t100.totalLifecycleKgCO2e) > 0,
    },
  };
}
