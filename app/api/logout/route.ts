export async function GET() {
  return new Response(null, {
    status: 302,
    headers: {
      Location: "/",
      "Set-Cookie": "gmail_tokens=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0",
    },
  });
}
