// TEMPORARY: the login teammate will replace this with the real session check
export default function requireAuth(req, res, next) {
  req.userId = "000000000000000000000001";
  next();
}