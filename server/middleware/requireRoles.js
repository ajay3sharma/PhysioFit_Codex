function requireRoles(...allowedRoles) {
  return (req, res, next) => {
    const userRoles = req.user?.roles || [];
    const authorized = allowedRoles.some((role) => userRoles.includes(role));

    if (!authorized) {
      return res.status(403).json({ message: "You do not have permission for this action" });
    }

    return next();
  };
}

module.exports = { requireRoles };