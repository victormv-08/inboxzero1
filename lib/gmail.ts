import { google } from "googleapis";

export type EmailRecord = {
  id: string;
  subject?: string;
  snippet?: string;
};

const SAMPLE_EMAILS: EmailRecord[] = [
  {
    id: "sample-1",
    subject: "Welcome to your new productivity tool",
    snippet: "Thanks for signing up. We’ll help you keep your inbox clean with smart summaries.",
  },
  {
    id: "sample-2",
    subject: "Your invoice for April is ready",
    snippet: "The invoice for your paid plan is attached. Please review and submit payment by May 5.",
  },
  {
    id: "sample-3",
    subject: "Limited-time discount on premium apps",
    snippet: "Unlock 30% off on premium tools with this offer valid through the end of the week.",
  },
];

const SCOPES = [
  "https://www.googleapis.com/auth/gmail.readonly",
  "https://www.googleapis.com/auth/gmail.modify",
];

function createAuthClient() {
  return new google.auth.OAuth2(
    process.env.GOOGLE_CLIENT_ID,
    process.env.GOOGLE_CLIENT_SECRET,
    process.env.GOOGLE_REDIRECT_URI
  );
}

export function getAuthUrl() {
  const auth = createAuthClient();
  return auth.generateAuthUrl({
    access_type: "offline",
    prompt: "consent",
    scope: SCOPES,
  });
}

export async function exchangeCodeForToken(code: string) {
  const auth = createAuthClient();
  const tokenResponse = await auth.getToken(code);
  return JSON.stringify(tokenResponse.tokens);
}

export function getAuthClientFromTokens(tokenJson: string) {
  const auth = createAuthClient();

  let token: any;
  try {
    token = JSON.parse(tokenJson);
  } catch {
    token = { access_token: tokenJson };
  }

  auth.setCredentials(token);
  return auth;
}

export async function fetchEmails(tokenJson?: string) {
  if (!tokenJson) {
    return SAMPLE_EMAILS;
  }

  const auth = getAuthClientFromTokens(tokenJson);
  const gmail = google.gmail({ version: "v1", auth });

  const listResponse = await gmail.users.messages.list({
    userId: "me",
    maxResults: 20,
  });

  const messages = listResponse.data.messages || [];

  const emails = await Promise.all(
    messages.map(async (message) => {
      const full = await gmail.users.messages.get({
        userId: "me",
        id: message.id!,
      });

      const headers = full.data.payload?.headers || [];
      const subject = headers.find((header) => header.name === "Subject")?.value;

      return {
        id: message.id!,
        subject: subject ?? "No subject",
        snippet: full.data.snippet ?? "",
      };
    })
  );

  return emails;
}
