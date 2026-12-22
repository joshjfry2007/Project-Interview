import jwt from "jsonwebtoken";

export function authMiddleware(req, res, next) {
    const header = req.headers.authorization;

    if (!header || !header.startsWith("Bearer ")) {
        return res.status(401).json({
            message: "header auth invalid :/",
        });
    }

    try {
        const token = header.split(" ")[1];
        const decoded = jwt.verify(token, process.env.ACCESS_KEY);

        req.userId = decoded.userId;

        next();
    } catch (err) {
        return res.status(401).json({
            message: "Invalid token :/",
        });
    }
}
