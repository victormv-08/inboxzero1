import { exchangeCodeForToken } from "@/lib/gmail";

export async function GET(request: Request) {
  const url = new URL(request.url);
  const code = url.searchParams.get("code");

  if (!code) {
    return new Response(JSON.stringify({ error: "Missing authorization code." }), { status: 400 });
  }

  try {
    const tokenJson = await exchangeCodeForToken(code);
    const encodedToken = encodeURIComponent(tokenJson);

    return new Response(null, {
      status: 302,
      headers: {
        Location: "/",
        "Set-Cookie": `gmail_tokens=${encodedToken}; Path=/; HttpOnly; SameSite=Lax; ${process.env.NODE_ENV === "production" ? "Secure;" : ""} Max-Age=31536000`,
      },
    });
  } catch (error) {
    return new Response(JSON.stringify({ error: "Unable to finish authentication." }), { status: 500 });
  }
}
