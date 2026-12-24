/** Ten equal lines, one set apart: the tenth part. */
export function TenthPart({ className = "" }: { className?: string }) {
  return (
    <div aria-hidden className={`flex items-end justify-between ${className}`}>
      {Array.from({ length: 10 }, (_, i) => (
        <span key={i} className={i === 9 ? "h-full w-[7%] bg-marigold" : "h-[72%] w-px bg-ink"} />
      ))}
    </div>
  );
}
