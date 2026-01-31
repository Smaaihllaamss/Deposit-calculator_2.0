'use strict';

/**
 * Main deposit calculator form element.
 *
 * @constant
 * @type {HTMLFormElement}
 */
export const depositCalcForm = document.forms['deposit-calc'];

/**
 * All input controls inside the deposit calculator form.
 *
 * @constant
 * @type {NodeListOf<HTMLInputElement>}
 */
export const inputControls =
  depositCalcForm.querySelectorAll('.input__control');

/**
 * Monthly addition field container.
 *
 * @constant
 * @type {HTMLElement}
 */
export const monthlyAddField = depositCalcForm.querySelector(
  '#monthly-addition-field'
);

/**
 * Monthly addition checkbox element.
 *
 * @constant
 * @type {HTMLInputElement}
 */
export const monthlyAddCheckbox =
  depositCalcForm.elements['monthly-addition-checkbox'];

/**
 * Inclusive taxes field container.
 *
 * @constant
 * @type {HTMLElement}
 */
export const inclusiveTaxesField = depositCalcForm.querySelector(
  '#calc-inclusive-taxes-field'
);

/**
 * Taxes checkbox element.
 *
 * @constant
 * @type {HTMLInputElement}
 */
export const taxesCheckbox = depositCalcForm.elements['taxes-checkbox'];

const monthlyAddAmountInput =
  depositCalcForm.elements['monthly-addition-amount'];

const taxRateInput = depositCalcForm.elements['tax-rate'];

/**
 * Output element for final balance.
 *
 * @constant
 * @type {HTMLElement}
 */
export const finalBalanceOut =
  depositCalcForm.querySelector('#final-balance-out');

/**
 * Output element for invested money.
 *
 * @constant
 * @type {HTMLElement}
 */
export const moneyInvestedOut = depositCalcForm.querySelector(
  '#money-invested-out'
);

/**
 * Output element for annual interest rate.
 *
 * @constant
 * @type {HTMLElement}
 */
export const annualRateOut =
  depositCalcForm.querySelector('#interest-rate-out');

/**
 * Output element for interest rate after taxes.
 *
 * @constant
 * @type {HTMLElement}
 */
export const rateAfterTaxesOut = depositCalcForm.querySelector(
  '#rate-after-taxes-out'
);

/**
 * Output element for taxes amount.
 *
 * @constant
 * @type {HTMLElement}
 */
export const taxesAmountOut =
  depositCalcForm.querySelector('#taxes-amount-out');

/**
 * Gets deposit amount value from form.
 *
 * @export
 * @function getDepositAmountValue
 * @returns {number} Deposit amount as float.
 */
export function getDepositAmountValue() {
  return parseFloat(depositCalcForm.elements['deposit-amount'].value);
}

/**
 * Gets annual interest rate value from form.
 *
 * @export
 * @function getAnnualRateValue
 * @returns {number} Annual rate as float.
 */
export function getAnnualRateValue() {
  return parseFloat(depositCalcForm.elements['annual-rate'].value);
}

/**
 * Gets compound frequency per year based on selected option.
 *
 * @export
 * @function getCompoundValue
 * @returns {number} Compound frequency (12, 4, 2, 1 or 0).
 */
export function getCompoundValue() {
  const compoundInputValue = String(depositCalcForm.elements['compound'].value);

  switch (compoundInputValue) {
    case 'Monthly':
      return 12;
    case 'Quarterly':
      return 4;
    case 'Semiannually':
      return 2;
    case 'Annually':
      return 1;
    default:
      return 0;
  }
}

/**
 * Gets deposit term in years.
 *
 * @export
 * @function getTermYearsValue
 * @returns {number} Term years as integer.
 */
export function getTermYearsValue() {
  return parseInt(depositCalcForm.elements['term-years'].value);
}

/**
 * Gets deposit term in months.
 *
 * @export
 * @function getTermMonthsValue
 * @returns {number} Term months as integer.
 */
export function getTermMonthsValue() {
  return parseInt(depositCalcForm.elements['term-months'].value);
}

/**
 * Checks if monthly addition checkbox is checked.
 *
 * @export
 * @function isMonthlyAddChecked
 * @returns {boolean} True if checked, false otherwise.
 */
export function isMonthlyAddChecked() {
  return monthlyAddCheckbox.checked;
}

/**
 * Gets monthly addition amount if checkbox is checked.
 *
 * @export
 * @function getMonthlyAdd
 * @param {boolean} checked - Whether monthly addition is enabled.
 * @returns {number} Monthly addition amount or 0.
 */
export function getMonthlyAdd(checked) {
  if (checked == true) {
    return parseFloat(monthlyAddAmountInput.value);
  }
  return 0;
}

/**
 * Checks if taxes checkbox is checked.
 *
 * @export
 * @function isTaxesChecked
 * @returns {boolean} True if checked, false otherwise.
 */
export function isTaxesChecked() {
  return taxesCheckbox.checked;
}

/**
 * Gets tax rate if taxes checkbox is checked.
 *
 * @export
 * @function getTaxRate
 * @param {boolean} checked - Whether taxes are enabled.
 * @returns {number} Tax rate percentage or 0.
 */
export function getTaxRate(checked) {
  if (checked == true) {
    return parseFloat(taxRateInput.value);
  }
  return 0;
}

/**
 * Clears a checkbox field input and feedback.
 *
 * @export
 * @function clearCheckboxField
 * @param {HTMLElement} wrapper - Checkbox field wrapper element.
 * @returns {void}
 */
export function clearCheckboxField(wrapper) {
  const inputEl = wrapper.querySelector('.input__control');
  const feedbackEl = wrapper.querySelector('.text-feedback');

  if (inputEl) {
    inputEl.value = 0;
    inputEl.classList.remove('is-valid', 'is-invalid');
  }

  if (feedbackEl) {
    feedbackEl.textContent = '';
    feedbackEl.classList.remove('valid-feedback', 'invalid-feedback');
  }
}

/**
 * Resets the deposit calculator form:
 * - Clears input fields
 * - Closes checkbox groups
 * - Clears error messages
 * - Clears calculation results
 *
 * @export
 * @function resetForm
 * @param {HTMLFormElement} depositCalcForm - The deposit calculator form.
 * @returns {void}
 */
export function resetForm(depositCalcForm) {
  // Clear input fields
  depositCalcForm.reset();

  // Close checkbox fields
  const checkboxFields = depositCalcForm.querySelectorAll('.checkbox-group');

  checkboxFields.forEach((field) => {
    field.classList.remove('is-open');
  });

  // Clear error messages
  const feedbackEls = depositCalcForm.querySelectorAll('.text-feedback');

  feedbackEls.forEach((element) => {
    element.textContent = '';
  });

  // Clear results
  finalBalanceOut.innerText = '';
  moneyInvestedOut.innerText = '';
  annualRateOut.innerText = '';
  rateAfterTaxesOut.innerText = '';
  taxesAmountOut.innerText = '';
}
