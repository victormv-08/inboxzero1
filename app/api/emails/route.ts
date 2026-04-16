import { cookies } from "next/headers";
import { fetchEmails } from "@/lib/gmail";

export async function GET() {
  try {
    const tokenCookie = cookies().get("gmail_tokens")?.value;
    if (!tokenCookie) {
      return new Response(JSON.stringify({ error: "Not authenticated." }), { status: 401 });
    }

    const emails = await fetchEmails(decodeURIComponent(tokenCookie));
    return new Response(JSON.stringify(emails), { status: 200 });
  } catch (error) {
    return new Response(JSON.stringify({ error: "Unable to load emails." }), { status: 500 });
  }
}
