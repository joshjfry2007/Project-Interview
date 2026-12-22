import { Router } from "express";
import prisma from "../lib/prisma.js"

const router  = Router();
router.get("/", async (req,res, next) => {
    try{
        const {category} = req.query;
        const questions = await prisma.question.findMany({
            where:{
                category : category ? String(category) : undefined,
            },
            orderBy : {
                id : "asc"
            }
        })
        res.status(200).json({
            success: true,
            questions //wrapping the questions in a json str.
        })
    }
    catch(e){
        console.log(e.message);
        next(e);
    }
});

export default router;