import { PrismaClient } from "@prisma/client"
import { questions } from "../src/data/questions.js";
const prisma = new PrismaClient();

async function main(){
    const currCount = prisma.question.count();
    if(currCount > 0){
        return;
    }
    await prisma.question.createMany({
        data : 
            questions.map((user) => (
                {text : user.text, category : user.category, difficulty: user.difficulty}
            ))
        ,
        skipDuplicates: true,
    })
}
main()
    .catch(e => {
        console.error(e.message)
    })
    .finally(async () => {await 
        prisma.$disconnect();
    })

export default prisma;