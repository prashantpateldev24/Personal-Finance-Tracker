/**
 * Confirmation dialog utility
 * @param {string} message - Confirmation message
 * @param {string} title - Dialog title
 * @returns {Promise<boolean>} User's confirmation
 */
export const confirmAction = (message, title = 'Confirm Action') => {
  return new Promise((resolve) => {
    const confirmed = window.confirm(`${title}\n\n${message}`);
    resolve(confirmed);
  });
};

