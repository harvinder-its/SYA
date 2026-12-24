"use client";

import { useState } from "react";
import { mailto } from "@/data/site";

const presets = ["25", "50", "100"];

/** Picks an amount and opens an email. No payment is taken on the site. */
export function GiveForm() {
  const [preset, setPreset] = useState("50");
  const [other, setOther] = useState("");
  const custom = Number(other) > 0;
  const amount = custom ? other : preset;

  return (
    <div className="flex flex-col gap-8">
      <div role="group" aria-label="Amount" className="grid grid-cols-3 border border-white/60">
        {presets.map((p) => (
          <button
            key={p}
            type="button"
            aria-pressed={!custom && preset === p}
            onClick={() => {
              setPreset(p);
              setOther("");
            }}
            className="h3 min-h-[104px] border-white/60 not-first:border-l hover:bg-white/10 aria-pressed:bg-white aria-pressed:text-ink"
          >
            ${p}
          </button>
        ))}
      </div>
      <label className="font-semibold">
        Other amount, in dollars (optional)
        <input
          type="number"
          inputMode="decimal"
          min="1"
          value={other}
          onChange={(e) => setOther(e.target.value)}
          className="field border-white! text-white! focus:shadow-[0_2px_0_#fff]!"
        />
      </label>
      <a
        href={mailto(
          "Daswand",
          `Sat Sri Akal,\n\nI would like to give $${amount} as daswand. Please tell me how.\n\nName:\n`,
        )}
        className="btn btn-marigold "
      >
        Give ${amount}
      </a>
    </div>
  );
}
