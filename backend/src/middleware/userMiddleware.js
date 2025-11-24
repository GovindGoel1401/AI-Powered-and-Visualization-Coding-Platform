const jwt = require("jsonwebtoken");
const User = require("../models/user");
const redisClient = require("../config/redis");

const userMiddleware = async (req, res, next) => {

    try {
        const { token } = req.cookies;
        if (!token) throw new Error("No Token Provided");

        const payload = jwt.verify(token, process.env.JWT_KEY);

        const user = await User.findById(payload._id);

        if (!user) throw new Error("User Not Found");

        const isBlocked = await redisClient.exists(`token:${token}`);
        if (isBlocked) throw new Error("Token Blocked");

        req.result = user;
        next();
    }
    catch (err) {
        return res.status(401).json({ message: "Unauthorized", error: err.message });
    }

};

module.exports = userMiddleware;
