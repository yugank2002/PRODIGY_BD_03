const forOwnersOnly = (req, res, next) => {
    if (req.user.role !== 'owner') {
        return res.status(403).json({ status: false, message: "Access denied. Owners only." });
    }
    next();
}

const forAdminsOnly = (req, res, next) => {
    if (req.user.role !== 'admin') {
        return res.status(403).json({ status: false, message: "Access denied. Admins only." });
    }
    next();
}

module.exports = { forOwnersOnly, forAdminsOnly };