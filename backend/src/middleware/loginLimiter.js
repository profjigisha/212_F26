import rateLimit from "express-rate-limit";

// npm install express-rate-limit

// This allows 3 login attempts every 15 minutes per IP address.
export const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15-minute window.
  max: 3, // Allow at most 3 requests from the same IP during that window.
  standardHeaders: true, // Send the current standard rate-limit headers.
  legacyHeaders: false, // Do not send the older, deprecated X-RateLimit-* headers.
  message: {
    error: // Message returned after the example limiter is exceeded.
      "Too many login attempts. Try again later.",
  },
});


/*

POST
https://localhost:9000/auth/login

{
  "email": "admin@test.com",
  "password": "Incorrect123"
}

Try sending requests multiple times until you get too many login attempts.

*/
