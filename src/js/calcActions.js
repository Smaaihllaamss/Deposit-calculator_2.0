'use strict';

import {
  round,
  buildCompoundParams,
  calcTotalDepositAmount,
  calcTotalProfit,
  calcRateAfterTaxes,
  calcDepositTax,
  calcAdditionTax,
} from './calcUtils.js';

import { logger } from './logger.js';

/**
 * Performs full deposit calculation workflow.
 *
 * Responsibilities:
 * - Logs input parameters for debugging.
 * - Builds compound parameters (periods, rate, interval).
 * - Calculates final balance including profit.
 * - Calculates total invested money.
 * - Calculates effective interest rate after taxes.
 * - Calculates total taxes amount.
 * - Logs results and returns them as an object.
 *
 * @export
 * @function calculateDeposit
 * @param {DepositParams} params - Deposit parameters object.
 * Note: Only the following fields are used in calculations:
 *   depAmount, annualRate, compoundPerYear, termYears, termMonths,
 *   monthlyAddAmount, taxRate.
 *   Fields monthlyAddChecked and taxesChecked are ignored.
 * @returns {CalculationResults} Calculation results object.
 */
export function calculateDeposit({
  depAmount,
  annualRate,
  compoundPerYear,
  termYears,
  termMonths,
  monthlyAddChecked,
  monthlyAddAmount,
  taxesChecked,
  taxRate,
}) {
  logger.debug('Step 3: Deposit params for calculation:', {
    depAmount,
    annualRate,
    compoundPerYear,
    termYears,
    termMonths,
    monthlyAddAmount,
    taxRate,
  });

  const { totalMonths, totalPeriods, compoundRate, compoundInterval } =
    buildCompoundParams(termYears, termMonths, compoundPerYear, annualRate);

  logger.debug('Step 4: Build Compound Params:', {
    totalMonths,
    totalPeriods,
    compoundRate,
    compoundInterval,
  });

  const finalBalance = calcFinalBalance(depAmount, monthlyAddAmount, taxRate, {
    totalMonths,
    totalPeriods,
    compoundRate,
    compoundInterval,
  });
  logger.debug('Step 6: Final Balance:', finalBalance);

  const moneyInvested = calcTotalDepositAmount(
    depAmount,
    monthlyAddAmount,
    totalMonths
  );
  logger.debug('Step 7: Money Invested:', moneyInvested);

  const interestRateAfterTaxes = calcRateAfterTaxes(annualRate, taxRate);
  logger.debug('Step 8: Interest Rate After Taxes:', interestRateAfterTaxes);

  const taxesAmount = calcTotalTaxes(depAmount, monthlyAddAmount, taxRate, {
    totalMonths,
    totalPeriods,
    compoundRate,
    compoundInterval,
  });
  logger.debug('Step 9: Taxes Amount:', taxesAmount);

  logger.info(
    `Deposit Calculations: \n  Final Balance: ${finalBalance}, \n  Money Invested: ${moneyInvested}, \n  Interest Rate After Taxes: ${interestRateAfterTaxes}, \n  Taxes Amount: ${taxesAmount}`
  );

  return {
    finalBalance,
    moneyInvested,
    interestRateAfterTaxes,
    taxesAmount,
    annualRate,
  };
}

/**
 * Calculates final balance including deposit amount and profit.
 *
 * @param {number} depAmount - Initial deposit amount.
 * @param {number} monthlyAddAmount - Monthly addition amount.
 * @param {number} taxRate - Tax rate percentage.
 * @param {CompoundParams} compoundParams - Compound parameters object.
 * @returns {number} Final balance rounded.
 */
function calcFinalBalance(
  depAmount,
  monthlyAddAmount,
  taxRate,
  { totalMonths, totalPeriods, compoundRate, compoundInterval }
) {
  const totalDepositAmount = calcTotalDepositAmount(
    depAmount,
    monthlyAddAmount,
    totalMonths
  );

  const totalProfit = calcTotalProfit(depAmount, monthlyAddAmount, taxRate, {
    totalMonths,
    totalPeriods,
    compoundRate,
    compoundInterval,
  });

  logger.debug(
    `Step 5: \n Total Deposit Amount: ${totalDepositAmount} \n Total Profit: ${totalProfit}`
  );

  return round(totalDepositAmount + totalProfit);
}

/**
 * Calculates total taxes amount (deposit tax + addition tax).
 *
 * @param {number} depAmount - Initial deposit amount.
 * @param {number} monthlyAddAmount - Monthly addition amount.
 * @param {number} taxRate - Tax rate percentage.
 * @param {CompoundParams} compoundParams - Compound parameters object.
 * @returns {number} Total taxes rounded.
 */
function calcTotalTaxes(
  depAmount,
  monthlyAddAmount,
  taxRate,
  { totalMonths, totalPeriods, compoundRate, compoundInterval }
) {
  const depositTax = calcDepositTax(
    depAmount,
    totalPeriods,
    compoundRate,
    taxRate
  );

  const additionTax = calcAdditionTax(
    monthlyAddAmount,
    taxRate,
    totalMonths,
    compoundRate,
    compoundInterval
  );

  return round(depositTax + additionTax);
}
