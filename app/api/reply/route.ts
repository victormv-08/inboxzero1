import { generateReply } from "@/lib/openai";

export async function POST(request: Request) {
  try {
    const email = (await request.json()) as { subject?: string; snippet?: string };
    const reply = await generateReply(email);
    return new Response(JSON.stringify({ reply }), { status: 200 });
  } catch (error) {
    return new Response(JSON.stringify({ error: "Unable to generate reply." }), { status: 500 });
  }
}
