const jwt = require("jsonwebtoken");
const jwtSecret = process.env.JWT_KEY;

if (!jwtSecret) {
  throw new Error("JWT_KEY environment variable is not set");
}

module.exports = (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader) {
      return res.status(401).json({
        message: "No authentication header"
      });
    }

    const token = authHeader.split(" ")[1];

    const decodedToken = jwt.verify(
      token,
      jwtSecret
    );

    req.userData = {
      email: decodedToken.email,
      userId: decodedToken.userId
    };

    next();

  } catch (error) {
    res.status(401).json({
      message: "You are not authenticated!"
    });
  }
};