'use strict';

import {
  depositCalcForm,
  getDepositAmountValue,
  getAnnualRateValue,
  getTermYearsValue,
  getTermMonthsValue,
  isMonthlyAddChecked,
  getMonthlyAdd,
  isTaxesChecked,
  getTaxRate,
} from './depositCalcForm.js';

/**
 * Error messages used across validation functions.
 * Each key corresponds to a specific validation rule.
 *
 * @constant
 * @type {Object<string,string>}
 */
const errorMessages = {
  required: 'This field is required.',
  invalidNumber: 'Please enter a valid number.',
  negativeValue: 'The value cannot be negative.',
  depAmountOverflow: 'The deposit amount cannot exceed 50,000,000.',
  interestRateOverflow: 'The interest rate cannot exceed 100%.',
  compound: 'Please choose compound frequency.',
  termYearsOverflow: 'The deposit term cannot exceed 100 years.',
  termMonths: 'The deposit term cannot exceed 11 months.',
  monthlyAddOverflow: 'The monthly addition cannot exceed 50,000.',
  taxRateOverflow: 'The tax rate cannot exceed 100%.',
};

depositCalcForm.noValidate = true;

/**
 * Validates that a required input is not empty.
 *
 * @export
 * @function validateRequiredInput
 * @param {HTMLInputElement} input - Input element to validate.
 * @returns {boolean} True if valid, false otherwise.
 */
export function validateRequiredInput(input) {
  const result = isEmpty(
    parseFloat(depositCalcForm.elements['deposit-amount'].value)
  );

  if (result.valid) {
    markValid(input);
    return true;
  } else {
    markInvalid(input, result.error);
    return false;
  }
}

/**
 * Validates deposit amount field.
 *
 * @export
 * @function validateDepositAmount
 * @param {HTMLInputElement} input - Deposit amount input.
 * @returns {boolean} True if valid, false otherwise.
 */
export function validateDepositAmount(input) {
  const inputValue = getDepositAmountValue();
  const result = isDepositAmountValid(inputValue);

  if (result.valid) {
    markValid(input);
    return true;
  } else {
    markInvalid(input, result.error);
    return false;
  }
}

/**
 * Validates annual interest rate field.
 *
 * @export
 * @function validateAnnualRate
 * @param {HTMLInputElement} input - Annual rate input.
 * @returns {boolean} True if valid, false otherwise.
 */
export function validateAnnualRate(input) {
  const inputValue = getAnnualRateValue();
  const result = isInterestRateValid(inputValue);

  if (result.valid) {
    markValid(input);
    return true;
  } else {
    markInvalid(input, result.error);
    return false;
  }
}

/**
 * Validates deposit term in years.
 *
 * @export
 * @function validateTermYears
 * @param {HTMLInputElement} input - Term years input.
 * @returns {boolean} True if valid, false otherwise.
 */
export function validateTermYears(input) {
  const inputValue = getTermYearsValue();
  const result = isTermYearsValid(inputValue);

  if (result.valid) {
    markValid(input);
    return true;
  } else {
    markInvalid(input, result.error);
    return false;
  }
}

/**
 * Validates deposit term in months.
 *
 * @export
 * @function validateTermMonths
 * @param {HTMLInputElement} input - Term months input.
 * @returns {boolean} True if valid, false otherwise.
 */
export function validateTermMonths(input) {
  const inputValue = getTermMonthsValue();
  const result = isTermMonthsValid(inputValue);

  if (result.valid) {
    markValid(input);
    return true;
  } else {
    markInvalid(input, result.error);
    return false;
  }
}

/**
 * Validates monthly addition amount field.
 *
 * @export
 * @function validateMonthlyAddAmount
 * @param {HTMLInputElement} input - Monthly addition input.
 * @returns {boolean} True if valid, false otherwise.
 */
export function validateMonthlyAddAmount(input) {
  const inputValue = getMonthlyAdd(isMonthlyAddChecked());
  const result = isMonthlyAddAmountValid(inputValue);

  if (result.valid) {
    markValid(input);
    return true;
  } else {
    markInvalid(input, result.error);
    return false;
  }
}

/**
 * Validates tax rate field.
 *
 * @export
 * @function validateTaxRate
 * @param {HTMLInputElement} input - Tax rate input.
 * @returns {boolean} True if valid, false otherwise.
 */
export function validateTaxRate(input) {
  const inputValue = getTaxRate(isTaxesChecked());
  const result = isTaxRateValid(inputValue);

  if (result.valid) {
    markValid(input);
    return true;
  } else {
    markInvalid(input, result.error);
    return false;
  }
}

/**
 * Marks an input as valid and updates feedback message.
 *
 * @param {HTMLInputElement} input - Input element.
 * @param {string} [feedbackMessage=''] - Optional feedback message.
 */
function markValid(input, feedbackMessage = '') {
  input.classList.remove('is-valid', 'is-invalid');
  input.classList.add('is-valid');
  input.setCustomValidity('');

  const wrapper = input.closest('.deposit-calc__input-field');
  const feedbackEl = wrapper.querySelector('.text-feedback');

  feedbackEl.textContent = '';
  feedbackEl.classList.remove('valid-feedback', 'invalid-feedback');
  feedbackEl.classList.add('valid-feedback');
  feedbackEl.textContent = feedbackMessage;
}

/**
 * Marks an input as invalid and updates feedback message.
 *
 * @param {HTMLInputElement} input - Input element.
 * @param {string} [feedbackMessage='Invalid data!'] - Feedback message.
 */
function markInvalid(input, feedbackMessage = 'Invalid data!') {
  input.classList.remove('is-valid', 'is-invalid');
  input.classList.add('is-invalid');
  input.setCustomValidity(feedbackMessage);

  const wrapper = input.closest('.deposit-calc__input-field');
  const feedbackEl = wrapper.querySelector('.text-feedback');

  feedbackEl.textContent = '';
  feedbackEl.classList.remove('valid-feedback', 'invalid-feedback');
  feedbackEl.classList.add('invalid-feedback');
  feedbackEl.textContent = feedbackMessage;
}

/**
 * Validates all deposit parameters before calculation.
 *
 * @export
 * @function validateDepositParams
 * @param {ValidationParams} params - Deposit parameters subset for validation.
 * @returns {ValidationResults} Validation results for each parameter.
 */
export function validateDepositParams({
  depAmount,
  annualRate,
  compoundPerYear,
  termYears,
  termMonths,
  monthlyAddAmount,
  taxRate,
}) {
  const { valid: isDepAmountValid } = isDepositAmountValid(depAmount);
  const { valid: isAnnualRateValid } = isInterestRateValid(annualRate);
  const { valid: isCompoundSelected } = isCompoundFreqSelected(compoundPerYear);
  const { valid: isYearsValid } = isTermYearsValid(termYears);
  const { valid: isMonthsValid } = isTermMonthsValid(termMonths);
  const { valid: isMonthlyAddValid } =
    isMonthlyAddAmountValid(monthlyAddAmount);
  const { valid: isTaxesValid } = isTaxRateValid(taxRate);

  return {
    isDepAmountValid,
    isAnnualRateValid,
    isCompoundSelected,
    isYearsValid,
    isMonthsValid,
    isMonthlyAddValid,
    isTaxesValid,
  };
}

/**
 * Checks if a value is considered empty.
 *
 * @param {*} value - Value to check.
 * @returns {boolean} True if value is empty ('' | null | undefined), false otherwise.
 */
function isEmpty(value) {
  return value === '' || value === null || value === undefined;
}

/**
 * Checks if a value is a valid finite number.
 *
 * @param {*} value - Value to check.
 * @returns {boolean} True if value is a finite number, false otherwise.
 */
function isValidNumber(value) {
  return typeof value === 'number' && !isNaN(value) && isFinite(value);
}

/**
 * Validates deposit amount.
 *
 * Rules:
 * - Required (not empty or zero).
 * - Must be a valid number.
 * - Must be non-negative.
 * - Must not exceed 50,000,000.
 *
 * @param {number} depAmount - Deposit amount.
 * @returns {{valid: boolean, error?: string}} Validation result.
 */
function isDepositAmountValid(depAmount) {
  if (isEmpty(depAmount) || depAmount === 0) {
    return { valid: false, error: errorMessages.required };
  }

  if (!isValidNumber(depAmount)) {
    return { valid: false, error: errorMessages.invalidNumber };
  }

  if (depAmount < 0) {
    return { valid: false, error: errorMessages.negativeValue };
  }

  if (depAmount > 50000000) {
    return { valid: false, error: errorMessages.depAmountOverflow };
  }

  return { valid: true };
}

/**
 * Validates annual interest rate.
 *
 * Rules:
 * - Required (not empty or zero).
 * - Must be a valid number.
 * - Must be non-negative.
 * - Must not exceed 100%.
 *
 * @param {number} annualRate - Annual interest rate.
 * @returns {{valid: boolean, error?: string}} Validation result.
 */
function isInterestRateValid(annualRate) {
  if (isEmpty(annualRate) || annualRate === 0) {
    return { valid: false, error: errorMessages.required };
  }

  if (!isValidNumber(annualRate)) {
    return { valid: false, error: errorMessages.invalidNumber };
  }

  if (annualRate < 0) {
    return { valid: false, error: errorMessages.negativeValue };
  }

  if (annualRate > 100) {
    return { valid: false, error: errorMessages.interestRateOverflow };
  }

  return { valid: true };
}

/**
 * Validates compound frequency per year.
 *
 * Rules:
 * - Must be a valid number.
 * - Must be greater than 0.
 *
 * @param {number} compoundPerYear - Compound frequency per year.
 * @returns {{valid: boolean, error?: string}} Validation result.
 */
function isCompoundFreqSelected(compoundPerYear) {
  if (!isValidNumber(compoundPerYear)) {
    return { valid: false, error: errorMessages.invalidNumber };
  }

  if (compoundPerYear === 0) {
    return { valid: false, error: errorMessages.compound };
  }

  if (compoundPerYear > 0) return { valid: true };

  return { valid: false, error: errorMessages.negativeValue };
}

/**
 * Validates deposit term in years.
 *
 * Rules:
 * - Required.
 * - Must be a valid number.
 * - Must be non-negative.
 * - Must not exceed 100 years.
 *
 * @param {number} termYears - Deposit term in years.
 * @returns {{valid: boolean, error?: string}} Validation result.
 */
function isTermYearsValid(termYears) {
  if (isEmpty(termYears)) {
    return { valid: false, error: errorMessages.required };
  }

  if (!isValidNumber(termYears)) {
    return { valid: false, error: errorMessages.invalidNumber };
  }

  if (termYears < 0) {
    return { valid: false, error: errorMessages.negativeValue };
  }

  if (termYears > 100) {
    return { valid: false, error: errorMessages.termYearsOverflow };
  }

  return { valid: true };
}

/**
 * Validates deposit term in months.
 *
 * Rules:
 * - Required.
 * - Must be a valid number.
 * - Must be non-negative.
 * - Must not exceed 11 months.
 *
 * @param {number} termMonths - Deposit term in months.
 * @returns {{valid: boolean, error?: string}} Validation result.
 */
function isTermMonthsValid(termMonths) {
  if (isEmpty(termMonths)) {
    return { valid: false, error: errorMessages.required };
  }

  if (!isValidNumber(termMonths)) {
    return { valid: false, error: errorMessages.invalidNumber };
  }

  if (termMonths < 0) {
    return { valid: false, error: errorMessages.negativeValue };
  }

  if (termMonths > 11) {
    return { valid: false, error: errorMessages.termMonths };
  }

  return { valid: true };
}

/**
 * Validates monthly addition amount.
 *
 * Rules:
 * - Must be a valid number.
 * - Must be non-negative.
 * - Must not exceed 50,000.
 *
 * @param {number} monthlyAddAmount - Monthly addition amount.
 * @returns {{valid: boolean, error?: string}} Validation result.
 */
function isMonthlyAddAmountValid(monthlyAddAmount) {
  if (!isValidNumber(monthlyAddAmount)) {
    return { valid: false, error: errorMessages.invalidNumber };
  }

  if (monthlyAddAmount < 0) {
    return { valid: false, error: errorMessages.negativeValue };
  }

  if (monthlyAddAmount > 50000) {
    return { valid: false, error: errorMessages.monthlyAddOverflow };
  }

  return { valid: true };
}

/**
 * Validates tax rate.
 *
 * Rules:
 * - Must be a valid number.
 * - Must be non-negative.
 * - Must not exceed 100%.
 *
 * @param {number} taxRate - Tax rate percentage.
 * @returns {{valid: boolean, error?: string}} Validation result.
 */
function isTaxRateValid(taxRate) {
  if (!isValidNumber(taxRate)) {
    return { valid: false, error: errorMessages.invalidNumber };
  }

  if (taxRate < 0) {
    return { valid: false, error: errorMessages.negativeValue };
  }

  if (taxRate > 100) {
    return { valid: false, error: errorMessages.taxRateOverflow };
  }

  return { valid: true };
}
