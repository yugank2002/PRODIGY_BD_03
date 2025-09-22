const emailValidate = (req, res, next) => {
    const { email } = req.body;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email || !emailRegex.test(email)) {
        return res.status(400).json({ status: false, message: "Invalid email format" });
    }
    next();
}


module.exports = emailValidate;