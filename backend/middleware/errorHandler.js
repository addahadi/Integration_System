const globalErrorHandler = (err, req, res, next) => {
  err.statusCode = err.statusCode || 500;
  err.status = err.status || 'error';

  console.error('🔥 ERROR LOG:', { message: err.message, stack: err.stack, path: req.originalUrl });

  if (err.isOperational) {
    res.status(err.statusCode).json({
      status: err.status,
      messageKey: err.messageKey,
      ...(err.fields && { fields: err.fields }) 
    });
  } else {
    res.status(500).json({ status: 'error', messageKey: 'ERROR_DEFAULT' });
  }
};
export default globalErrorHandler;