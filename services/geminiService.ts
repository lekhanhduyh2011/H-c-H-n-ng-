import { TranslationResponse, ExampleSentence, QuizQuestion, EtymologyResponse } from "../types";

export const translateText = async (text: string, imageBase64?: string): Promise<TranslationResponse> => {
  const response = await fetch("/api/translate", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ text, imageBase64 }),
  });

  if (!response.ok) {
    const errData = await response.json().catch(() => ({}));
    throw new Error(errData.error || "Translation API failed");
  }

  return response.json();
};

export const generateExample = async (word: string): Promise<ExampleSentence> => {
  const response = await fetch("/api/example", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ word }),
  });

  if (!response.ok) {
    const errData = await response.json().catch(() => ({}));
    throw new Error(errData.error || "Example API failed");
  }

  return response.json();
};

export const generateAIQuiz = async (
  vocab: { simplified: string; traditional?: string; vietnamese: string; pinyin: string }[],
  grammarPoints: { title: string; structure: string; explanation: string }[],
  hskLevel: number,
  difficulty: string,
  scriptMode: 'simplified' | 'traditional' = 'simplified'
): Promise<QuizQuestion[]> => {
  const response = await fetch("/api/quiz", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ vocab, grammarPoints, hskLevel, difficulty, scriptMode }),
  });

  if (!response.ok) {
    const errData = await response.json().catch(() => ({}));
    throw new Error(errData.error || "Quiz Generation API failed");
  }

  return response.json();
};

export const explainGrammarWithAI = async (
  title: string,
  structure: string,
  explanation: string,
  wordList: string[]
): Promise<string> => {
  const response = await fetch("/api/grammar-explain", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title, structure, explanation, wordList }),
  });

  if (!response.ok) {
    const errData = await response.json().catch(() => ({}));
    throw new Error(errData.error || "Grammar Explanation API failed");
  }

  const data = await response.json();
  return data.explanation;
};

export const createChatSession = () => {
  const history: Array<{ role: string; parts: Array<{ text: string }> }> = [];
  return {
    sendMessage: async ({ message }: { message: string }) => {
      history.push({ role: "user", parts: [{ text: message }] });

      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ history }),
      });

      if (!response.ok) {
        // Remove the failed user message from local history
        history.pop();
        const errData = await response.json().catch(() => ({}));
        throw new Error(errData.error || "Chat message failed");
      }

      const data = await response.json();
      history.push({ role: "model", parts: [{ text: data.text }] });
      return { text: data.text };
    },
  };
};

export const generateEtymology = async (word: string): Promise<EtymologyResponse> => {
  const response = await fetch("/api/etymology", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ word }),
  });

  if (!response.ok) {
    const errData = await response.json().catch(() => ({}));
    throw new Error(errData.error || "Etymology API failed");
  }

  return response.json();
};
