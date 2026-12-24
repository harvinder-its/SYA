import "server-only";
import { site } from "@/data/site";

export interface JobApplication {
  name: string;
  email: string;
  phone: string;
  position: string;
  message: string;
  resume: File;
}

/**
 * The single place that decides where applications go. It emails the resume to
 * the SYA inbox through Resend and stores nothing on the site. To use another
 * destination, replace this function's body.
 *
 * Needs RESEND_API_KEY and APPLICATIONS_FROM (an address on a domain verified
 * in Resend). APPLICATIONS_TO is optional and defaults to the site email.
 */
export async function deliverApplication(
  app: JobApplication,
): Promise<"sent" | "not-configured" | "failed"> {
  const key = process.env.RESEND_API_KEY;
  const from = process.env.APPLICATIONS_FROM;
  if (!key || !from) return "not-configured";

  try {
    const content = Buffer.from(await app.resume.arrayBuffer()).toString("base64");
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from,
        to: [process.env.APPLICATIONS_TO ?? site.email],
        reply_to: app.email,
        subject: `Job application: ${app.position}`,
        text: [
          `Name: ${app.name}`,
          `Email: ${app.email}`,
          `Phone: ${app.phone || "not given"}`,
          `Position: ${app.position}`,
          "",
          app.message || "(no message)",
        ].join("\n"),
        attachments: [{ filename: app.resume.name, content }],
      }),
      signal: AbortSignal.timeout(20_000),
    });
    if (!res.ok) console.error("Application email failed with status", res.status);
    return res.ok ? "sent" : "failed";
  } catch {
    console.error("Application email could not be sent");
    return "failed";
  }
}
