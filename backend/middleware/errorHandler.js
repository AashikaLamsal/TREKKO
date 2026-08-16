
/**
 * Global Error Handling Middleware
 * Catch all errors passed from next(err) and return a structured JSON response
 */
const errorHandler = (err, req, res, next) => {
    console.error(`❌ API Error [${req.method} ${req.path}]:`, err.message);

    const statusCode = err.statusCode || 500;
    const message = err.message || 'An unexpected server error occurred';

    res.status(statusCode).json({
        success: false,
        error: message,
        stack: process.env.NODE_ENV === 'development' ? err.stack : undefined
    });
};

module.exports = errorHandler;
