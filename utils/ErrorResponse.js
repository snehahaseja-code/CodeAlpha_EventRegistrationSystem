/**
 * Custom Error class that carries an HTTP status code.
 * Allows controllers to throw errors like:
 *   throw new ErrorResponse('Event not found', 404)
 * which the global error handler converts into a clean JSON response.
 */
class ErrorResponse extends Error {
  constructor(message, statusCode) {
    super(message);
    this.statusCode = statusCode;
    Error.captureStackTrace(this, this.constructor);
  }
}

module.exports = ErrorResponse;
