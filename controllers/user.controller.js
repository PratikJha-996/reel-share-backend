const { validationResult } = require("express-validator");
const userService = require("../config/services/user.service");
const jwt = require("jsonwebtoken");

exports.registerUser = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    // your service call here
    const user = await userService.registerUser(
      req.body.username,
      req.body.email,
      req.body.password
    );

    res.status(201).json(user);

  } catch (error) {
    next(error);
  }
};

exports.loginUser = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    const user = await userService.loginUser(email, password);

    const token = jwt.sign(
      { userId: user._id },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    res.json({ token, user });

  } catch (error) {
    next(error);
  }
};