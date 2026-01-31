'use strict';

/**
 * Global typedefs for the project.
 * These types are referenced across modules via JSDoc.
 */

/**
 * Deposit parameters passed from form to calculation.
 *
 * @typedef {Object} DepositParams
 * @property {number} depAmount - Initial deposit amount, currency units.
 * @property {number} annualRate - Annual interest rate, %.
 * @property {number} compoundPerYear - Compound frequency per year, times.
 * @property {number} termYears - Deposit term in years.
 * @property {number} termMonths - Deposit term in months.
 * @property {boolean} monthlyAddChecked - Whether monthly addition is enabled.
 * @property {number} monthlyAddAmount - Monthly addition amount, currency units.
 * @property {boolean} taxesChecked - Whether taxes are applied.
 * @property {number} taxRate - Tax rate, %.
 */

/**
 * Subset of deposit parameters used for validation.
 *
 * @typedef {Object} ValidationParams
 * @property {number} depAmount - Deposit amount, currency units.
 * @property {number} annualRate - Annual interest rate, %.
 * @property {number} compoundPerYear - Compound frequency per year, times.
 * @property {number} termYears - Deposit term in years.
 * @property {number} termMonths - Deposit term in months.
 * @property {number} monthlyAddAmount - Monthly addition amount, currency units.
 * @property {number} taxRate - Tax rate, %.
 */

/**
 * Validation results for deposit parameters.
 *
 * @typedef {Object} ValidationResults
 * @property {boolean} isDepAmountValid - Whether deposit amount is valid.
 * @property {boolean} isAnnualRateValid - Whether annual rate is valid.
 * @property {boolean} isCompoundSelected - Whether compound frequency is selected.
 * @property {boolean} isYearsValid - Whether term years is valid.
 * @property {boolean} isMonthsValid - Whether term months is valid.
 * @property {boolean} isMonthlyAddValid - Whether monthly addition is valid.
 * @property {boolean} isTaxesValid - Whether tax rate is valid.
 */

/**
 * Compound parameters used in deposit calculations.
 *
 * @typedef {Object} CompoundParams
 * @property {number} totalMonths - Total months of deposit term.
 * @property {number} totalPeriods - Total compound periods.
 * @property {number} compoundRate - Compound rate per period, %.
 * @property {number} compoundInterval - Interval between compounds in months.
 */

/**
 * Results of deposit calculation.
 *
 * @typedef {Object} CalculationResults
 * @property {number} finalBalance - Final balance after profit and taxes, currency units.
 * @property {number} moneyInvested - Total invested money, currency units.
 * @property {number} interestRateAfterTaxes - Effective interest rate after taxes, %.
 * @property {number} taxesAmount - Total taxes amount, currency units.
 * @property {number} annualRate - Annual interest rate, % (unchanged).
 */
