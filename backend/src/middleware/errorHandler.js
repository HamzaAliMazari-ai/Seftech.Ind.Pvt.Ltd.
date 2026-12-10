const { ZodError } = require('zod');
const multer = require('multer');

function errorHandler(err, _req, res, _next) {
  if (err instanceof ZodError) {
    return res.status(400).json({
      error: 'Validation failed',
      details: err.errors.map((e) => ({
        field: e.path.join('.'),
        message: e.message,
      })),
    });
  }

  if (err instanceof multer.MulterError) {
    return res.status(400).json({ error: err.message });
  }

  if (err && err.code === 'P2002') {
    return res.status(409).json({
      error: 'A record with this unique identifier already exists.',
    });
  }

  if (err && err.code === 'P2025') {
    return res.status(404).json({ error: 'Requested record was not found.' });
  }

  if (
    err &&
    (err.name === 'PrismaClientInitializationError' ||
      err.name === 'PrismaClientKnownRequestError' ||
      err.name === 'PrismaClientUnknownRequestError' ||
      String(err.code || '').startsWith('P1'))
  ) {
    console.error('[Database Error]', err.message);
    return res.status(503).json({
      error: 'Database service unavailable. Please check PostgreSQL connection settings.',
    });
  }

  if (err && err.statusCode) {
    return res.status(err.statusCode).json({ error: err.message });
  }

  console.error('[API Error]', err);
  return res.status(500).json({
    error: 'An unexpected server error occurred.',
  });
}

module.exports = errorHandler;
