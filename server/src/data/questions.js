export const INTERVIEW_CATEGORIES = Object.freeze({
    BEHAVIORAL: "Behavioral",
    TECHNICAL_DEPTH: "Technical depth",
    COMMUNICATION: "Communication"
});

export const INTERVIEW_CATEGORY_LIST = Object.freeze(Object.values(INTERVIEW_CATEGORIES));

export const questions = [
    {
        id: 1,
        text: "Tell me about yourself.",
        category: INTERVIEW_CATEGORIES.BEHAVIORAL,
        difficulty: "Medium"
    },
    {
        id: 2,
        text: "Describe a challenge you faced in a team and how you handled it?",
        category: INTERVIEW_CATEGORIES.BEHAVIORAL,
        difficulty: "Medium"
    },
    {
        id: 3,
        text: "If you were to find the square root of a number, how would you do it in log(n) time without any built-in functions?",
        category: INTERVIEW_CATEGORIES.TECHNICAL_DEPTH,
        difficulty: "Medium"
    },
    {
        id: 4,
        text: "What are some of the disadvantages of using a linked list over an array?",
        category: INTERVIEW_CATEGORIES.TECHNICAL_DEPTH,
        difficulty: "Medium"
    },
    {
        id: 5,
        text: "How would you find a duplicate element in an array efficiently?",
        category: INTERVIEW_CATEGORIES.TECHNICAL_DEPTH,
        difficulty: "Medium"
    },
    {
        id: 6,
        text: "How would you explain Backtracking?",
        category: INTERVIEW_CATEGORIES.TECHNICAL_DEPTH,
        difficulty: "Medium"
    },
    {
        id: 7,
        text: "Explain a technical project you built to someone without a programming background.",
        category: INTERVIEW_CATEGORIES.COMMUNICATION,
        difficulty: "Medium"
    },
    {
        id: 8,
        text: "If you were the leader of a project and one of your teammates prioritized UI over functionality, which one would you focus more on considering you have limited time and market prefers UI more?",
        category: INTERVIEW_CATEGORIES.COMMUNICATION,
        difficulty: "Medium"
    }
];

export default questions;