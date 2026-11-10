const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";

/**
 * Creates a new interview session on the server.
 * Returns the created session object (including its id).
 */
export async function createSession() {
    const res = await fetch(`${API_BASE_URL}/sessions`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({})
    });

    const data = await res.json();
    if (!res.ok) {
        throw new Error(data.message || "Failed to create interview session.");
    }

    return data.session;
}

/**
 * Fetches the questions list from the server.
 */
export async function fetchQuestions() {
    const res = await fetch(`${API_BASE_URL}/questions`);
    const data = await res.json();

    if (!res.ok) {
        throw new Error(data.message || "Failed to fetch questions.");
    }

    return data.questions;
}

/**
 * Sends an answer to the server for evaluation.
 * Server validates body with Zod and stores it in session.
 * Returns the evaluated feedback object.
 */
export async function submitAnswer(sessionId, questionId, prompt, answer) {
    const res = await fetch(`${API_BASE_URL}/sessions/${sessionId}/answers`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            questionId,
            prompt,
            answer
        })
    });

    const data = await res.json();
    if (!res.ok) {
        throw new Error(data.message || "Failed to score answer.");
    }

    // Server returns { success: true, entry: { id, feedback, ... } }
    return data.entry.feedback;
}