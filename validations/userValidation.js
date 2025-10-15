const validator = require("validator");

exports.validateRegister = ({ name, email, password }) => {
  if (!name || !email || !password) {
    return "All fields are required";
  }

  if (!validator.isEmail(email)) {
    return "Invalid email format";
  }

  if (password.length < 6) {
    return "Password must be at least 6 characters long";
  }

  return null; // no error
};

exports.validateLogin = ({ email, password }) => {
  if (!email || !password) {
    return "All fields are required";
  }

  if (!validator.isEmail(email)) {
    return "Invalid email format";
  }

  return null; // no error
};
