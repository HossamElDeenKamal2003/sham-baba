const response = require("../../shared/response");

const validateRegister = (req, res, next) => {
  const { username, email, password, phoneNumber } = req.body;

  if (!username || !email || !password || !phoneNumber) {
    return response.badRequest(res, "All fields are required");
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return response.badRequest(res, "Invalid email format");
  }

  const phoneRegex = /^[0-9]{10,15}$/;
  if (!phoneRegex.test(phoneNumber)) {
    return response.badRequest(res, "Invalid phone number format");
  }

  next();
};

const validateLogin = (req, res, next) => {
  const { phoneNumber, password } = req.body;
  if (!phoneNumber || !password) {
    return response.badRequest(res, "Phone number and password are required");
  }
  next();
};

module.exports = { validateRegister, validateLogin };
