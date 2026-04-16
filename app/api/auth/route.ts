import { getAuthUrl } from "@/lib/gmail";

export async function GET() {
  const authUrl = getAuthUrl();
  return new Response(null, {
    status: 302,
    headers: {
      Location: authUrl,
    },
  });
}
