import { Router } from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import prisma from "../lib/prisma.js";
import { loginSchema } from "../validators/loginSchema.js";
import { registerSchema } from "../validators/registerSchema.js";
import { authMiddleware } from "../middleware/authMiddleware.js";

const router = Router();

router.post("/register", async (req, res) => {
    const result = registerSchema.safeParse(req.body);
    if (!result.success) {
        return res.status(400).json({
            message: "failed parsing through 😞",
        });
    }
    const { name, email, password } = result.data;

    try {
        const passHash = await bcrypt.hash(password, 10);
        const user = await prisma.user.create({
            data: {
                name: name,
                email: email,
                passwordHash: passHash,
            },
            select: {
                id: true,
                name: true,
                email: true,
            },
        });

        const token = jwt.sign(
            { userId: user.id },
            process.env.ACCESS_KEY
        );

        return res.status(201).json({ token, user });
    } catch (err) {
        if (err.code === "P2002") {
            return res.status(409).json({
                message: "email already registered :/",
            });
        }
        return res.status(500).json({
            message: "User was not created",
        });
    }
});

router.post("/login", async (req, res) => {
    const result = loginSchema.safeParse(req.body);
    if (!result.success) {
        return res.status(400).json({
            message: "failed parsing through 😞",
        });
    }

    const { email, password } = result.data;

    try {
        const user = await prisma.user.findUnique({
            where: {
                email: email,
            },
            select: {
                id: true,
                name: true,
                email: true,
                passwordHash: true,
            },
        });

        if (!user || !(await bcrypt.compare(password, user.passwordHash))) {
            return res.status(401).json({
                message: "Invalid email or password :/",
            });
        }

        const token = jwt.sign(
            { userId: user.id },
            process.env.ACCESS_KEY
        );

        const { passwordHash, ...safeUser } = user;
        return res.json({ token, user: safeUser });
    } catch (err) {
        return res.status(500).json({
            message: "login failed :(",
        });
    }
});

router.get("/myinfo", authMiddleware, async (req, res) => {
    const user = await prisma.user.findUnique({
        where: {
            id: req.userId,
        },
        select: {
            id: true,
            name: true,
            email: true,
        },
    });

    if (!user) {
        return res.status(404).json({
            message: "No such user found",
        });
    }

    return res.status(200).json({ user, success: true });
});

export default router;
