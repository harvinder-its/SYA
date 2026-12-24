"use client";

import { useActionState, useState } from "react";
import { applyForJob, type ApplyState } from "./actions";
import { GENERAL_APPLICATION, MAX_RESUME_BYTES } from "./constants";

const initial: ApplyState = { status: "idle", message: "" };
const label = "block font-semibold text-ink";

export function ApplicationForm({ positions }: { positions: string[] }) {
  const [state, action, pending] = useActionState(applyForJob, initial);
  const [fileError, setFileError] = useState("");

  if (state.status === "sent") {
    return (
      <p role="status" className="h3 text-ink">
        {state.message}
      </p>
    );
  }

  const v = state.values;
  return (
    <form action={action} className="space-y-9">
      <div className="grid gap-x-8 gap-y-9 sm:grid-cols-2">
        <label className={label}>
          Full name
          <input name="name" autoComplete="name" required defaultValue={v?.name} className="field" />
        </label>
        <label className={label}>
          Email
          <input name="email" type="email" autoComplete="email" required defaultValue={v?.email} className="field" />
        </label>
        <label className={label}>
          Phone (optional)
          <input name="phone" type="tel" autoComplete="tel" defaultValue={v?.phone} className="field" />
        </label>
        <label className={label}>
          Position
          <select key={v?.position} name="position" defaultValue={v?.position ?? GENERAL_APPLICATION} className="field">
            {[...positions, GENERAL_APPLICATION].map((p) => (
              <option key={p}>{p}</option>
            ))}
          </select>
        </label>
      </div>
      <label className={label}>
        Tell us about yourself (optional)
        <textarea name="message" rows={5} maxLength={4000} defaultValue={v?.message} className="field py-3" />
      </label>
      <div>
        <label className={label}>
          Resume, PDF or Word
          <input
            name="resume"
            type="file"
            required
            accept=".pdf,.doc,.docx"
            aria-describedby="resume-hint"
            onChange={(e) => {
              const file = e.target.files?.[0];
              const tooBig = !!file && file.size > MAX_RESUME_BYTES;
              setFileError(tooBig ? "This file is over 4 MB. Please choose a smaller one." : "");
              if (tooBig) e.target.value = "";
            }}
            className="field cursor-pointer py-3 text-lg file:mr-4 file:cursor-pointer file:border-0 file:bg-ink file:px-4 file:py-1.5 file:font-semibold file:text-white"
          />
        </label>
        <p
          id="resume-hint"
          aria-live="polite"
          className={`small mt-2 ${fileError ? "font-semibold text-[#a3201a]" : ""}`}
        >
          {fileError || "Up to 4 MB."}
        </p>
      </div>
      <div hidden>
        <label>
          Leave this empty
          <input name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <p role="alert" className="font-semibold text-[#a3201a] empty:hidden">
        {state.message}
      </p>
      <button type="submit" disabled={pending} className="btn btn-ink disabled:opacity-60">
        {pending ? "Sending..." : "Send application"}
      </button>
    </form>
  );
}
