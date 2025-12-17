const jwt = require('jsonwebtoken');

const JWTAuthentication = (req, res, next) => {
    const auth = req.headers['authorization'];
    if(!auth) {
        return res.status(403).json({
            message: 'Unathorized, JWT token is require',
        })
    }
    try {
        const decode = jwt.verify(auth, process.env.JWT_SECRET);
        req.user = decode;
        next();
    } catch (error) {
        return res.status(403).json({
            message: "Unathorized, JWT token wrong or expire"
        })
    }
};

module.exports = {
    JWTAuthentication,
}