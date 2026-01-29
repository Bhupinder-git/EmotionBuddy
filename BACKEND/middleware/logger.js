/**
 * Request logger middleware
 * Logs all incoming requests with method, path, and body
 */
const loggerMiddleware = (req, res, next) => {
  console.log(`${req.method} ${req.path}`);

  if (req.body && Object.keys(req.body).length > 0) {
    console.log("Body:", req.body);
  }

  next();
};

module.exports = loggerMiddleware;
