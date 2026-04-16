import OpenAI from "openai";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export type EmailRecord = {
  subject?: string;
  snippet?: string;
};

export async function analyzeEmail(email: EmailRecord) {
  const prompt = `You are an email assistant.

Classify this email into one of: important, promotion, spam, or other.
Provide a short 1-2 sentence summary for a busy professional.

Subject: ${email.subject ?? ""}
Content: ${email.snippet ?? ""}

Respond in JSON exactly like this:
{ "category": "...", "summary": "..." }
`;

  const response = await openai.chat.completions.create({
    model: "gpt-4.1-mini",
    messages: [{ role: "user", content: prompt }],
    temperature: 0.2,
    max_tokens: 180,
  });

  const raw = response.choices?.[0]?.message?.content;
  if (!raw) {
    return { category: "other", summary: "No summary available." };
  }

  try {
    return JSON.parse(raw);
  } catch {
    return { category: "other", summary: raw.trim() };
  }
}

export async function generateReply(email: EmailRecord) {
  const prompt = `Write a short, polite reply to this message in a professional tone.

Subject: ${email.subject ?? ""}
Content: ${email.snippet ?? ""}

Keep the reply brief and helpful.
`;

  const response = await openai.chat.completions.create({
    model: "gpt-4.1-mini",
    messages: [{ role: "user", content: prompt }],
    temperature: 0.4,
    max_tokens: 180,
  });

  return response.choices?.[0]?.message?.content?.trim() ?? "Unable to generate a reply.";
}
