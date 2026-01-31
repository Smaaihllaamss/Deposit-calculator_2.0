'use strict';

import { logger } from './logger.js';

/**
 * Entry point of the Deposit Calculator application.
 *
 * This module initializes the calculator by attaching
 * global event listeners to the DOM once the document
 * has fully loaded.
 *
 * Responsibilities:
 * - Wait for the DOMContentLoaded event.
 * - Call {@link initFofmListeners} to set up form event handlers.
 *
 * @module main
 */

import { initFormListeners } from './formListeners.js';

document.addEventListener('DOMContentLoaded', () => {
  initFormListeners();
});
