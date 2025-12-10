const { 
  createUser, 
  findUserByEmail, 
  findUserById, 
  findUserByPhoneNumber 
} = require("./auth.repo");
const bcrypt = require("bcrypt");
const { generateToken } = require("../../../../util/jwt");

class AuthService {
  async register(userData) {
    const existingUserEmail = await findUserByEmail(userData.email);
    if (existingUserEmail) {
      return { success: false, message: "Email already in use" };
    }

    const existingUserPhone = await findUserByPhoneNumber(userData.phoneNumber);
    if (existingUserPhone) {
      return { success: false, message: "Phone number already in use" };
    }

    const hashedPassword = await bcrypt.hash(userData.password, 10);
    userData.password = hashedPassword;

    const newUser = await createUser(userData);

    const userObj = newUser.toObject();
    delete userObj.password;
    return {
      success: true,
      message: "User registered successfully. Please verify your account before login.",
      data: userObj
    };
  }

  async login(userData) {
    const user = await findUserByPhoneNumber(userData.phoneNumber);
    if (!user) {
      return { success: false, message: "User not found" };
    }

    const isMatch = await bcrypt.compare(userData.password, user.password);
    if (!isMatch) {
      return { success: false, message: "Incorrect password" };
    }

    if (!user.isVerified) {
      return { success: false, message: "Account not verified. Please verify your account first." };
    }

    const userObj = user.toObject();
    delete userObj.password;

    return {
      success: true,
      data: {
        ...userObj,
        token: generateToken(user._id)
      }
    };
  }

}

module.exports = new AuthService(); 
