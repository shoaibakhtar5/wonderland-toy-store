const AuthService = require('../services/authService');

class AuthController {

    static async register(req, res) {
        try {
            const user = await AuthService.register(req.body);
            res.status(201).json(user);
        } catch (err) {
            res.status(400).json({ error: err.message });
        }
    }

    static async login(req, res) {
        try {
            const { email, password } = req.body;
            const data = await AuthService.login(email, password);
            res.json(data);
        } catch (err) {
            res.status(401).json({ error: err.message });
        }
    }
}

module.exports = AuthController;
