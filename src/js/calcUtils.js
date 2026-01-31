'use strict';

/**
 * Rounds a numeric value to two decimal places.
 *
 * @param {number} value - Value to round.
 * @returns {number} Rounded value.
 */
export function round(value) {
  return Math.round(value * 100) / 100;
}

/**
 * Builds compound parameters based on deposit term and annual rate.
 *
 * @param {number} termYears - Deposit term in years.
 * @param {number} termMonths - Deposit term in months.
 * @param {number} compoundPerYear - Compound frequency per year.
 * @param {number} annualRate - Annual interest rate (%).
 * @returns {CompoundParams} Compound parameters object.
 */
export function buildCompoundParams(
  termYears,
  termMonths,
  compoundPerYear,
  annualRate
) {
  const totalMonths = calcTotalMonths(termYears, termMonths);
  const totalPeriods = calcTotalPeriods(termYears, termMonths, compoundPerYear);
  const compoundRate = calcCompoundRate(annualRate, compoundPerYear);
  const compoundInterval = calcCompoundInterval(compoundPerYear);

  return {
    totalMonths,
    totalPeriods,
    compoundRate,
    compoundInterval,
  };
}

/**
 * Calculates total months of deposit term.
 *
 * @param {number} termYears - Deposit term in years.
 * @param {number} termMonths - Deposit term in months.
 * @returns {number} Total months.
 */
function calcTotalMonths(termYears, termMonths) {
  return termYears * 12 + termMonths;
}

/**
 * Calculates total compound periods.
 *
 * @param {number} termYears - Deposit term in years.
 * @param {number} termMonths - Deposit term in months.
 * @param {number} compoundPerYear - Compound frequency per year.
 * @returns {number} Total compound periods.
 */
function calcTotalPeriods(termYears, termMonths, compoundPerYear) {
  return termYears * compoundPerYear + (termMonths / 12) * compoundPerYear;
}

/**
 * Calculates compound rate per period.
 *
 * @param {number} annualRate - Annual interest rate (%).
 * @param {number} compoundPerYear - Compound frequency per year.
 * @returns {number} Compound rate per period.
 */
function calcCompoundRate(annualRate, compoundPerYear) {
  return annualRate / 100 / compoundPerYear;
}

/**
 * Calculates interval between compoundings in months.
 *
 * @param {number} compoundPerYear - Compound frequency per year.
 * @returns {number} Compound interval in months.
 */
function calcCompoundInterval(compoundPerYear) {
  return 12 / compoundPerYear;
}

/**
 * Calculates total invested money (deposit + monthly additions).
 *
 * @param {number} depAmount - Initial deposit amount.
 * @param {number} monthlyAddAmount - Monthly addition amount.
 * @param {number} totalMonths - Total months of deposit term.
 * @returns {number} Total invested money.
 */
export function calcTotalDepositAmount(
  depAmount,
  monthlyAddAmount,
  totalMonths
) {
  // (totalMonths - 1) - except for the last month
  return depAmount + monthlyAddAmount * (totalMonths - 1);
}

/**
 * Calculates total profit from deposit and monthly additions.
 *
 * @param {number} depAmount - Initial deposit amount.
 * @param {number} monthlyAddAmount - Monthly addition amount.
 * @param {number} taxRate - Tax rate percentage.
 * @param {CompoundParams} compoundParams - Compound parameters object.
 * @returns {number} Total profit rounded.
 */
export function calcTotalProfit(
  depAmount,
  monthlyAddAmount,
  taxRate,
  { totalMonths, totalPeriods, compoundRate, compoundInterval }
) {
  const depositProfit = calcDepositProfit(
    depAmount,
    taxRate,
    totalPeriods,
    compoundRate
  );

  const additionProfit = calcAdditionProfit(
    monthlyAddAmount,
    taxRate,
    totalMonths,
    compoundRate,
    compoundInterval
  );

  return round(depositProfit + additionProfit);
}

/**
 * Calculates deposit profit after taxes.
 *
 * Logic:
 * - If the "Calculate inclusive of taxes" checkbox is not selected,
 *   taxes are not deducted.
 *
 * @param {number} depAmount - Initial deposit amount.
 * @param {number} taxRate - Tax rate percentage.
 * @param {number} totalPeriods - Total compound periods.
 * @param {number} compoundRate - Compound rate per period.
 * @returns {number} Deposit profit after taxes.
 */

function calcDepositProfit(depAmount, taxRate, totalPeriods, compoundRate) {
  let depBalance = depAmount;
  let depProfit = 0;

  for (let i = 1; i <= totalPeriods; i++) {
    const { interest, tax, netInterest } = applyInterest(
      depBalance,
      compoundRate,
      taxRate
    );

    depBalance += netInterest;
    depProfit += netInterest;
  }

  return round(depProfit);
}

/**
 * Calculates profit from monthly additions after taxes.
 *
 * @param {number} monthlyAddAmount - Monthly addition amount.
 * @param {number} taxRate - Tax rate percentage.
 * @param {number} totalMonths - Total months of deposit term.
 * @param {number} compoundRate - Compound rate per period.
 * @param {number} compoundInterval - Interval between compoundings.
 * @returns {number} Addition profit after taxes.
 */
function calcAdditionProfit(
  monthlyAddAmount,
  taxRate,
  totalMonths,
  compoundRate,
  compoundInterval
) {
  let addBalance = 0;
  let addProfit = 0;

  for (let month = 1; month <= totalMonths; month++) {
    addBalance += monthlyAddAmount;

    //Checking whether the capitalization period has begun
    if (month % compoundInterval === 0) {
      const { interest, tax, netInterest } = applyInterest(
        addBalance,
        compoundRate,
        taxRate
      );

      addBalance += netInterest;
      addProfit += netInterest;
    }
  }

  return round(addProfit);
}

/**
 * Calculates effective annual rate after taxes.
 *
 * @param {number} annualRate - Annual interest rate (%).
 * @param {number} taxRate - Tax rate percentage.
 * @returns {number} Effective annual rate after taxes.
 */
export function calcRateAfterTaxes(annualRate, taxRate) {
  return round(annualRate * (1 - taxRate / 100));
}

/**
 * Calculates total deposit tax amount.
 *
 * @param {number} depAmount - Initial deposit amount.
 * @param {number} totalPeriods - Total compound periods.
 * @param {number} compoundRate - Compound rate per period.
 * @param {number} taxRate - Tax rate percentage.
 * @returns {number} Total deposit tax.
 */
export function calcDepositTax(depAmount, totalPeriods, compoundRate, taxRate) {
  let depBalance = depAmount;
  let depTax = 0;

  for (let i = 1; i <= totalPeriods; i++) {
    const { interest, tax, netInterest } = applyInterest(
      depBalance,
      compoundRate,
      taxRate
    );

    depBalance += netInterest;
    depTax += tax;
  }

  return round(depTax);
}

/**
 * Calculates total tax amount from monthly additions.
 *
 * @param {number} monthlyAddAmount - Monthly addition amount.
 * @param {number} taxRate - Tax rate percentage.
 * @param {number} totalMonths - Total months of deposit term.
 * @param {number} compoundRate - Compound rate per period.
 * @param {number} compoundInterval - Interval between compoundings.
 * @returns {number} Total addition tax.
 */
export function calcAdditionTax(
  monthlyAddAmount,
  taxRate,
  totalMonths,
  compoundRate,
  compoundInterval
) {
  let addBalance = 0;
  let addTax = 0;

  for (let month = 1; month <= totalMonths; month++) {
    addBalance += monthlyAddAmount;

    if (month % compoundInterval === 0) {
      const { interest, tax, netInterest } = applyInterest(
        addBalance,
        compoundRate,
        taxRate
      );

      addBalance += netInterest;
      addTax += tax;
    }
  }

  return round(addTax);
}

/**
 * Applies interest calculation with tax deduction.
 *
 * @param {number} balance - Current balance.
 * @param {number} compoundRate - Compound rate per period.
 * @param {number} taxRate - Tax rate percentage.
 * @returns {{interest: number, tax: number, netInterest: number}} Interest breakdown.
 */
function applyInterest(balance, compoundRate, taxRate) {
  const interest = balance * compoundRate; // accrued interest
  const tax = interest * (taxRate / 100); // interest tax
  const netInterest = interest - tax; // net interest after tax

  return { interest, tax, netInterest };
}
