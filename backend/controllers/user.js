const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const User = require("../models/user");

const jwtSecret = process.env.JWT_KEY;

if (!jwtSecret) {
  throw new Error("JWT_KEY environment variable is not set");
}

exports.createUser = (req, res, next) => {
  bcrypt.hash(req.body.password, 10)
    .then(hash => {
      const user = new User({
        email: req.body.email,
        password: hash
      });

      return user.save();
    })
    .then(result => {
      return res.status(201).json({
        message: "User created!",
        result: result
      });
    })
    .catch(err => {
      console.error("Signup error:", err);

      return res.status(500).json({
        message: "Unable to create user."
      });
    });
};

exports.userLogin = (req, res, next) => {
  let fetchedUser;

  User.findOne({ email: req.body.email })
    .then(user => {
      if (!user) {
        throw new Error("User not found");
      }

      fetchedUser = user;

      return bcrypt.compare(req.body.password, user.password);
    })
    .then(result => {
      if (!result) {
        throw new Error("Wrong password");
      }

      const token = jwt.sign(
        {
          email: fetchedUser.email,
          userId: fetchedUser._id
        },
        jwtSecret,
        { expiresIn: "1h" }
      );

      return res.status(200).json({
        token: token,
        expiresIn: 3600,
        userId: fetchedUser._id
      });
    })
    .catch(err => {
      console.error("Login error:", err.message);

      return res.status(401).json({
        message: "Invalid authentication credentials!"
      });
    });
};