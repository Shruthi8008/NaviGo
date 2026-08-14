const sendResponse = (res, statusCode, success, data = null, message = '', error = null) => {
  return res.status(statusCode).json({
    success,
    data,
    message,
    error: error ? (error.message || error) : null,
  });
};

const sendSuccess = (res, data, message = 'Success', statusCode = 200) => {
  return sendResponse(res, statusCode, true, data, message, null);
};

const sendError = (res, message = 'Error occurred', statusCode = 500, error = null) => {
  return sendResponse(res, statusCode, false, null, message, error);
};

module.exports = {
  sendResponse,
  sendSuccess,
  sendError,
};
