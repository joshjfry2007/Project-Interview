"use client";

import { useState, useEffect } from "react";
import questions from "@/data/question";
import { isValidInterviewFeedback } from "@/data/interviewContract";
import { createSession, submitAnswer } from "@/lib/interviewApi";

export function useInterview() {
    // Session state
    const [sessionId, setSessionId] = useState(null);
    const [isInitializing, setIsInitializing] = useState(true);

    // Interview-related state
    const [questionIndex, setQuestionIndex] = useState(0);
    const [answer, setAnswer] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [error, setError] = useState(null);
    const [history, setHistory] = useState([]);
    const [currentPrompt, setCurrentPrompt] = useState(questions[0].text);
    const [followUpsUsed, setFollowUpsUsed] = useState(0);
    const [questionFinished, setQuestionFinished] = useState(false);

    const isLastQuestion = questionIndex === questions.length - 1;
    const interviewFinished = isLastQuestion && questionFinished;

    // Create session on mount
    useEffect(() => {
        let mounted = true;

        async function initSession() {
            try {
                setIsInitializing(true);
                const session = await createSession();
                if (mounted) {
                    setSessionId(session.id);
                }
            } catch (err) {
                if (mounted) {
                    setError("Failed to connect to the server. Make sure the server is running.");
                }
            } finally {
                if (mounted) {
                    setIsInitializing(false);
                }
            }
        }

        initSession();

        return () => {
            mounted = false;
        };
    }, []);

    // Submit the current answer to the server
    const handleSubmit = async () => {
        if (answer.trim().length === 0 || isSubmitting || questionFinished) return;

        if (!sessionId) {
            setError("No active session found. Please refresh or restart.");
            return;
        }

        setIsSubmitting(true);
        setError(null);

        try {
            const currentQuestion = questions[questionIndex];

            // Call the Express API: POST /api/sessions/:id/answers
            const feedback = await submitAnswer(
                sessionId,
                currentQuestion.id,
                currentPrompt,
                answer
            );

            if (!isValidInterviewFeedback(feedback)) {
                throw new Error("The evaluator returned feedback in an unexpected format.");
            }

            setHistory((prev) => [
                ...prev,
                {
                    id: crypto.randomUUID(),
                    question: currentPrompt,
                    answer,
                    category: currentQuestion.category,
                    feedback,
                },
            ]);

            if (followUpsUsed < 1 && feedback.followUp) {
                setCurrentPrompt(feedback.followUp);
                setFollowUpsUsed((count) => count + 1);
            } else {
                setQuestionFinished(true);
            }

            setAnswer("");
        } catch (err) {
            setError(err.message || "Unable to score your answer. Please try again.");
        } finally {
            setIsSubmitting(false);
        }
    };

    // Move to the next base question
    const handleNextQuestion = () => {
        if (!questionFinished || isLastQuestion || isSubmitting) return;

        const nextIndex = questionIndex + 1;

        setQuestionIndex(nextIndex);
        setCurrentPrompt(questions[nextIndex].text);
        setAnswer("");
        setFollowUpsUsed(0);
        setQuestionFinished(false);
        setError(null);
    };

    // Reset everything and create a fresh session on the server
    const startNewSession = async () => {
        try {
            setIsSubmitting(true);
            const session = await createSession();
            setSessionId(session.id);
            setQuestionIndex(0);
            setAnswer("");
            setError(null);
            setHistory([]);
            setCurrentPrompt(questions[0].text);
            setFollowUpsUsed(0);
            setQuestionFinished(false);
        } catch (err) {
            setError("Failed to start a new session on the server.");
        } finally {
            setIsSubmitting(false);
        }
    };

    return {
        sessionId,
        isInitializing,
        questions,
        questionIndex,
        answer,
        setAnswer,
        isSubmitting,
        error,
        history,
        currentPrompt,
        questionFinished,
        isLastQuestion,
        interviewFinished,
        handleSubmit,
        handleNextQuestion,
        startNewSession,
    };
}