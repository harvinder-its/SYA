"use server";

import { jobs } from "@/data/jobs";
import { site } from "@/data/site";
import { deliverApplication } from "@/lib/deliverApplication";
import { GENERAL_APPLICATION, MAX_RESUME_BYTES } from "./constants";

export interface ApplyState {
  status: "idle" | "sent" | "error";
  message: string;
  values?: Record<string, string>;
}

async function isResumeFile(file: File) {
  const head = Buffer.from(await file.slice(0, 4).arrayBuffer()).toString("hex");
  const name = file.name.toLowerCase();
  return (
    (name.endsWith(".pdf") && head === "25504446") ||
    (name.endsWith(".docx") && head === "504b0304") ||
    (name.endsWith(".doc") && head === "d0cf11e0")
  );
}

export async function applyForJob(_prev: ApplyState, data: FormData): Promise<ApplyState> {
  const text = (key: string, max: number) => {
    const v = data.get(key);
    return typeof v === "string" ? v.trim().slice(0, max) : "";
  };
  const values = {
    name: text("name", 120).replace(/[\r\n]+/g, " "),
    email: text("email", 200),
    phone: text("phone", 40),
    position: text("position", 200),
    message: text("message", 4000),
  };
  const fail = (message: string): ApplyState => ({ status: "error", message, values });

  // Honeypot: people never see this field, simple bots fill it in.
  if (text("website", 200)) return { status: "sent", message: "Thank you." };

  if (!values.name) return fail("Please enter your name.");
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
    return fail("Please enter a valid email address.");
  }
  if (![GENERAL_APPLICATION, ...jobs.map((j) => j.title)].includes(values.position)) {
    return fail("Please choose a position from the list.");
  }
  const resume = data.get("resume");
  if (!(resume instanceof File) || resume.size === 0) return fail("Please attach your resume.");
  if (resume.size > MAX_RESUME_BYTES) return fail("Your resume must be 4 MB or smaller.");
  if (!(await isResumeFile(resume))) return fail("Your resume must be a PDF, DOC, or DOCX file.");

  const result = await deliverApplication({ ...values, resume });
  if (result === "sent") {
    return { status: "sent", message: "Thank you. We have received your application." };
  }
  return fail(
    result === "not-configured"
      ? `Online applications are not open yet, so nothing was sent. Please email your resume to ${site.email}.`
      : `We could not send your application. Please try again, or email your resume to ${site.email}.`,
  );
}
