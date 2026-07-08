/**
 * Async error wrapper.
 * Wraps async controller functions so any rejected promise / thrown error
 * is passed to Express's global error handler automatically.
 * This removes the need for repetitive try/catch blocks in controllers.
 *
 * Usage: router.get('/', asyncHandler(async (req, res) => { ... }))
 */
const asyncHandler = (fn) => (req, res, next) =>
  Promise.resolve(fn(req, res, next)).catch(next);

module.exports = asyncHandler;
