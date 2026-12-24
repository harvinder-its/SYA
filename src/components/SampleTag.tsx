import { showSampleTags } from "@/data/site";

/** Marks stand-in content so nobody mistakes it for a confirmed fact. */
export function SampleTag({ show }: { show?: boolean }) {
  if (!show || !showSampleTags) return null;
  return (
    <span className="ml-3 inline-block border border-dashed border-current px-2 align-middle small font-sans font-normal tracking-normal [font-stretch:100%] text-copper">
      Sample
    </span>
  );
}
