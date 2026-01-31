'use strict';

import {
  depositCalcForm,
  inputControls,
  monthlyAddField,
  monthlyAddCheckbox,
  inclusiveTaxesField,
  taxesCheckbox,
  clearCheckboxField,
} from './depositCalcForm.js';

import {
  /*inputFocusHandler,*/
  inputInputHandler,
  handleFormValidation,
  handleFormReset,
} from './calcHandlers.js';

/**
 * Initializes all event listeners for the deposit calculator form.
 *
 * Responsibilities:
 * - Handles form submission and triggers validation/calculation.
 * - Handles form reset and clears all fields/results.
 * - Toggles visibility of checkbox-dependent fields (monthly addition, taxes).
 * - Clears checkbox input fields when unchecked.
 * - Attaches input validation handlers to all input controls.
 *
 * @function initFormListeners
 * @returns {void} No return value.
 *
 * @listens submit - Validates and calculates deposit parameters.
 * @listens reset - Resets the form and clears results.
 * @listens change - Toggles checkbox-dependent fields.
 * @listens input - Validates user input in real time.
 */

export function initFormListeners() {
  // Submit form -> calculation
  depositCalcForm.addEventListener('submit', (event) => {
    handleFormValidation(event);
  });

  // Reset form
  depositCalcForm.addEventListener('reset', (event) => {
    handleFormReset(event);
  });

  // Checkbox: Monthly Addition
  monthlyAddCheckbox.addEventListener('change', () => {
    monthlyAddField.classList.toggle('is-open', monthlyAddCheckbox.checked);

    if (!monthlyAddCheckbox.checked) {
      const inputWrapper = monthlyAddField.querySelector(
        '.checkbox-group__input'
      );
      clearCheckboxField(inputWrapper);
    }
  });

  // Checkbox: Calculate inclusive of taxes
  taxesCheckbox.addEventListener('change', () => {
    inclusiveTaxesField.classList.toggle('is-open', taxesCheckbox.checked);

    if (!taxesCheckbox.checked) {
      const inputWrapper = inclusiveTaxesField.querySelector(
        '.checkbox-group__input'
      );
      clearCheckboxField(inputWrapper);
    }
  });

  // Input validation
  inputControls.forEach((input) => {
    input.addEventListener('input', inputInputHandler);
  });
}
