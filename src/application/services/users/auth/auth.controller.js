const AuthService = require("./auth.service"); 
const response = require("../../../../shared/response");
class AuthController {
  async register(req, res) {
    try {
      const result = await AuthService.register(req.body);
      if (!result.success) {
        return response.badRequest(res, result.message);
      }
      return response.success(res, result.data);
    } catch (err) {
      console.error("Register Error:", err);
      return response.serverError(res, err.message);
    }
  }

  async login(req, res) {
    try {
      const result = await AuthService.login(req.body);
      if (!result.success) {
        return response.badRequest(res, result.message);
      }
      return response.success(res, result.data);
    } catch (err) {
      console.error("Login Error:", err);
      return response.serverError(res, err.message);
    }
  }
}

module.exports = new AuthController();
