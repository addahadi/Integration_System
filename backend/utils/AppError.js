class AppError extends Error {
  constructor(messageKey, statusCode, fields = null) {
    super(messageKey); 
    this.statusCode = statusCode;
    this.status = `${statusCode}`.startsWith('4') ? 'fail' : 'error';
    this.isOperational = true; 
    this.messageKey = messageKey;
    this.fields = fields; 
    Error.captureStackTrace(this, this.constructor);
  }
}
export default AppError;