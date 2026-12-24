import Image from "next/image";
import type { HistoryEvent } from "@/data/history";
import { Figure } from "./Figure";

/** The entry's photo, or the SYA flag on white while there is none. */
export function HistoryPhoto({ event, frame, sizes }: { event: HistoryEvent; frame: string; sizes: string }) {
  if (event.photo) return <Figure photo={event.photo} frame={frame} sizes={sizes} />;
  return (
    <div className={`flex items-center justify-center border border-rule bg-white ${frame}`}>
      <Image src="/logo-flag-sand.png" alt="" width={1284} height={1110} sizes="260px" className="h-auto w-[46%]" />
    </div>
  );
}
