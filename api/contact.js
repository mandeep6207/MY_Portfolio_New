import { sendContactEmails } from "../server/contact.js";

export default async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");

  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Method not allowed" });
  }

  try {
    const { status, body } = await sendContactEmails(req.body || {});
    return res.status(status).json(body);
  } catch (error) {
    console.error("contact handler error", error);
    return res.status(500).json({ error: "Server error" });
  }
}
