import { analyzeEmail } from "@/lib/openai";

export async function POST(request: Request) {
  try {
    const emails = (await request.json()) as Array<{ id: string; subject?: string; snippet?: string }>;

    const results = await Promise.all(
      emails.map(async (email) => ({
        ...email,
        ...(await analyzeEmail(email)),
      }))
    );

    return new Response(JSON.stringify(results), { status: 200 });
  } catch (error) {
    return new Response(JSON.stringify({ error: "Unable to analyze emails." }), { status: 500 });
  }
}
