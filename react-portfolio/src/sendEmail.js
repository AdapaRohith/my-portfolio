import { EMAIL } from "./data.js";

// Messages go through FormSubmit, which forwards them to EMAIL.
// After you activate it, FormSubmit emails you a random code. You can put that
// code here instead of EMAIL so your address isn't visible in the request.
const ENDPOINT = `https://formsubmit.co/ajax/${EMAIL}`;

export async function sendEmail({ name, email, message }) {
  const response = await fetch(ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({
      name,
      email,
      message,
      _subject: `Portfolio message from ${name}`,
      _template: "table",
    }),
  });
  const result = await response.json().catch(() => ({}));
  // The service can answer "false" with a normal status, so check both.
  if (!response.ok || String(result.success) !== "true") {
    throw new Error(result.message || "The message was not accepted");
  }
}

export function mailtoLink({ name, email, message }) {
  const subject = encodeURIComponent(`Portfolio message from ${name}`);
  const body = encodeURIComponent(`${message}\n\nFrom: ${name}\nReply to: ${email}`.replace(/\n/g, "\r\n"));
  return `mailto:${EMAIL}?subject=${subject}&body=${body}`;
}
