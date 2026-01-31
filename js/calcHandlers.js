'use strict';

import {
  depositCalcForm,
  getDepositAmountValue,
  getAnnualRateValue,
  getCompoundValue,
  getTermYearsValue,
  getTermMonthsValue,
  isMonthlyAddChecked,
  getMonthlyAdd,
  isTaxesChecked,
  getTaxRate,
  resetForm,
} from './depositCalcForm.js';

import {
  validateDepositAmount,
  validateAnnualRate,
  validateTermYears,
  validateTermMonths,
  validateMonthlyAddAmount,
  validateTaxRate,
  validateRequiredInput,
  validateDepositParams,
} from './formValidation.js';

import { calculateDeposit } from './calcActions.js';
import { renderCalcResults } from './renderCalcResults.js';
import { logger } from './logger.js';

/**
 * Handles dynamic validation of input fields while the user types.
 *
 * Responsibilities:
 * - Detects which input field triggered the event.
 * - Calls the appropriate validation function based on the input name.
 * - Falls back to required field validation if no specific validator is found.
 *
 * @export
 * @function inputInputHandler
 * @param {InputEvent} event - Input event triggered by typing in a form field.
 * @returns {void} No return value.
 */
export function inputInputHandler(event) {
  const input = event.target;

  switch (input.name) {
    case 'deposit-amount':
      validateDepositAmount(input);
      break;
    case 'annual-rate':
      validateAnnualRate(input);
      break;
    case 'term-years':
      validateTermYears(input);
      break;
    case 'term-months':
      validateTermMonths(input);
      break;
    case 'monthly-addition-amount':
      validateMonthlyAddAmount(input);
      break;
    case 'tax-rate':
      validateTaxRate(input);
      break;
    default:
      if (input.required) {
        validateRequiredInput(input);
      }
  }
}

/**
 * Handles form submission: validates deposit parameters,
 * performs deposit calculation, and renders results.
 *
 * Responsibilities:
 * - Prevents default form submission.
 * - Collects deposit parameters from form inputs.
 * - Validates parameters using {@link validateDepositParams}.
 * - Logs validation results and warnings if validation fails.
 * - Calls {@link calculateDeposit} to compute results.
 * - Calls {@link renderCalcResults} to display results to the user.
 *
 * @export
 * @function handleFormValidation
 * @param {SubmitEvent} event - Form submit event.
 * @returns {void} No return value.
 */
export function handleFormValidation(event) {
  event.preventDefault();

  const depositParams = {
    depAmount: getDepositAmountValue(),
    annualRate: getAnnualRateValue(),
    compoundPerYear: getCompoundValue(),
    termYears: getTermYearsValue(),
    termMonths: getTermMonthsValue(),
    monthlyAddChecked: isMonthlyAddChecked(),
    monthlyAddAmount: getMonthlyAdd(isMonthlyAddChecked()),
    taxesChecked: isTaxesChecked(),
    taxRate: getTaxRate(isTaxesChecked()),
  };
  logger.debug('Step 1: Deposit params before vadidation', depositParams);

  // Params validation
  const {
    isDepAmountValid,
    isAnnualRateValid,
    isCompoundSelected,
    isYearsValid,
    isMonthsValid,
    isMonthlyAddValid,
    isTaxesValid,
  } = validateDepositParams(depositParams);

  if (
    !isDepAmountValid ||
    !isAnnualRateValid ||
    !isCompoundSelected ||
    !isYearsValid ||
    !isMonthsValid ||
    !isMonthlyAddValid ||
    !isTaxesValid
  ) {
    logger.warn('Step 2: Deposit parametres validation failed', {
      isDepAmountValid,
      isAnnualRateValid,
      isCompoundSelected,
      isYearsValid,
      isMonthsValid,
      isMonthlyAddValid,
      isTaxesValid,
    });
    return;
  }

  logger.debug('Step 2: Validation results', {
    isDepAmountValid,
    isAnnualRateValid,
    isCompoundSelected,
    isYearsValid,
    isMonthsValid,
    isMonthlyAddValid,
    isTaxesValid,
  });

  // Deposit calculating
  const {
    finalBalance,
    moneyInvested,
    interestRateAfterTaxes,
    taxesAmount,
    annualRate,
  } = calculateDeposit(depositParams);

  // Render calculation results
  renderCalcResults({
    finalBalance,
    moneyInvested,
    interestRateAfterTaxes,
    taxesAmount,
    annualRate,
  });
}

/**
 * Handles form reset event.
 *
 * Responsibilities:
 * - Calls {@link resetForm} to clear all input fields,
 *   checkbox states, error messages, and calculation results.
 *
 * @export
 * @function handleFormReset
 * @param {Event} event - Form reset event.
 * @returns {void} No return value.
 */
export function handleFormReset(event) {
  resetForm(depositCalcForm);
}
