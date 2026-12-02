export const forceHttps = (req, res, next) => {
  // req.secure returns true if request is HTTPS
  if (!req.secure) {
    // otherwise, redirect to secure request using HTTPS
    return res.redirect(`https://${req.headers.host}${req.url}`);
  }
  next();
};
