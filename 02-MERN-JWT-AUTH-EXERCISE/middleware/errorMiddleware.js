export function notFound(req, res) { return res.status(404).json({ message: 'Route not found' }); }

export function errorHandler(err, req, res, next) {
  if (res.headersSent) return next(err);
  if (err.code === 11000) return res.status(409).json({ message: 'Email already exists' });
  if (err.name === 'ValidationError' || err.name === 'CastError') {
    const errors = err.name === 'ValidationError' ? Object.values(err.errors).map(item => item.message) : undefined;
    return res.status(400).json({ message: 'Validation failed', ...(errors ? { errors } : {}) });
  }
  const status = err.statusCode || 500;
  return res.status(status).json({ message: status === 500 ? 'Internal server error' : err.message });
}
