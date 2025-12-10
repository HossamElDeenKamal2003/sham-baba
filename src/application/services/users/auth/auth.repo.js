const User = require("../..../../../../../domain/models/userModel");

const createUser = async (userData) => {
  const user = new User(userData);
  return await user.save();
};

const findUserByEmail = async (email) => {
  return await User.findOne({ email });
};

const findUserById = async (id) => {
  return await User.findById(id);
};

const findUserByPhoneNumber = async (phoneNumber) => {
  return await User.findOne({ phoneNumber });
};
module.exports = {
  createUser,
  findUserByEmail,
  findUserById,
  findUserByPhoneNumber
};