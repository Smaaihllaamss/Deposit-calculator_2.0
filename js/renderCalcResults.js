'use strict';

import {
  finalBalanceOut,
  moneyInvestedOut,
  annualRateOut,
  rateAfterTaxesOut,
  taxesAmountOut,
} from './depositCalcForm.js';

/**
 * Renders deposit calculation results into the form outputs.
 *
 * @export
 * @function renderCalcResults
 * @param {CalculationResults} results - Object containing calculation results.
 */
export function renderCalcResults({
  finalBalance,
  moneyInvested,
  interestRateAfterTaxes,
  taxesAmount,
  annualRate,
}) {
  const {
    finalBalanceRounded,
    moneyInvestedRounded,
    interestRateAfterTaxesRounded,
    taxesAmountRounded,
  } = roundCalcResults(
    finalBalance,
    moneyInvested,
    interestRateAfterTaxes,
    taxesAmount
  );

  finalBalanceOut.textContent = insertSeparators(finalBalanceRounded);
  moneyInvestedOut.textContent = insertSeparators(moneyInvestedRounded);
  annualRateOut.textContent = `${annualRate}% per annum`;
  rateAfterTaxesOut.textContent = `${insertSeparators(
    interestRateAfterTaxesRounded
  )}%`;
  taxesAmountOut.textContent = insertSeparators(taxesAmountRounded);
}

/**
 * Rounds calculation results to two decimal places.
 *
 * Note:
 * - This function operates on a subset of {@link CalculationResults}.
 * - The property `annualRate` is not passed here, since it remains unchanged
 *   and does not require rounding.
 *
 * @param {CalculationResults} results - Object containing calculation results.
 * @returns {Object} Rounded results object.
 * @returns {string} return.finalBalanceRounded - Rounded final balance.
 * @returns {string} return.moneyInvestedRounded - Rounded invested money.
 * @returns {string} return.interestRateAfterTaxesRounded - Rounded effective rate.
 * @returns {string} return.taxesAmountRounded - Rounded taxes amount.
 */
function roundCalcResults(
  finalBalance,
  moneyInvested,
  interestRateAfterTaxes,
  taxesAmount
) {
  const finalBalanceRounded = finalBalance.toFixed(2);
  const moneyInvestedRounded = moneyInvested.toFixed(2);
  const interestRateAfterTaxesRounded = interestRateAfterTaxes.toFixed(2);
  const taxesAmountRounded = taxesAmount.toFixed(2);

  return {
    finalBalanceRounded,
    moneyInvestedRounded,
    interestRateAfterTaxesRounded,
    taxesAmountRounded,
  };
}

/**
 * Inserts thousand separators into a numeric string.
 *
 * Example:
 * - Input: "1234567.89"
 * - Output: "1 234 567.89"
 *
 * @param {string|number} value - Value to format.
 * @returns {string} Formatted string with separators.
 */
function insertSeparators(value) {
  return String(value).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
}
