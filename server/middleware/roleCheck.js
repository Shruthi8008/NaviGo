const { sendError } = require('../utils/responseHelper');

const authorize = (...roles) => {
  return (req, res, next) => {
    if (!req.user || !roles.includes(req.user.role)) {
      return sendError(res, 'Forbidden: insufficient role privileges', 403);
    }
    next();
  };
};

module.exports = { authorize };
