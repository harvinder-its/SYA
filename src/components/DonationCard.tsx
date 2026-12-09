import { Button } from "@/components/ui/Button";
import { DotOrnament } from "@/components/decor/DotOrnament";
import { site } from "@/data/site";

const amounts = [
  { value: "$25", detail: "Seva supplies for one day" },
  { value: "$50", detail: "Meals for a food drive" },
  { value: "$100", detail: "Leadership workshop seat" },
];

/**
 * A quiet, editorial donation card. Suggested amounts and a single CTA.
 * The CTA currently opens the org's mailto inbox; when a real payment
 * processor is wired up, swap `externalHref` for the payment link.
 */
export function DonationCard() {
  return (
    <section className="parchment">
      <div className="mx-auto max-w-6xl px-6 py-20 sm:py-28">
        <div className="grid gap-12 lg:grid-cols-[1fr_26rem] lg:gap-20 lg:items-start">
          {/* Left: why give */}
          <div>
            <div className="flex items-center gap-3">
              <DotOrnament />
              <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-rust-600">
                Support the work
              </p>
            </div>
            <h2 className="mt-5 font-display text-2xl font-medium tracking-tight text-ink-900 sm:text-3xl">
              Every dollar becomes service
            </h2>
            <p className="mt-4 max-w-xl text-base leading-7 text-ink-600 sm:text-lg sm:leading-8">
              SYA is member-funded, not grant-funded. What comes in goes
              directly to seva days, youth leadership, and the food drives
              that keep our communities connected.
            </p>
            <ul className="mt-8 space-y-3">
              <li className="flex items-start gap-3">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-rust-500" />
                <span className="text-sm leading-6 text-ink-600">
                  100% of donations fund programs, not overhead
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-rust-500" />
                <span className="text-sm leading-6 text-ink-600">
                  Quarterly receipts shared with every donor
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-rust-500" />
                <span className="text-sm leading-6 text-ink-600">
                  Tax-deductible, 501(c)(3) status pending
                </span>
              </li>
            </ul>
          </div>

          {/* Right: the gift card */}
          <div className="rounded-3xl border border-cream-200 bg-white p-8 shadow-sm sm:p-10">
            <div className="flex items-baseline justify-between">
              <p className="font-display text-lg font-medium tracking-tight text-ink-900">
                Make a gift
              </p>
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-ink-400">
                One-time
              </p>
            </div>
            <div className="mt-6 grid grid-cols-3 gap-3">
              {amounts.map((a) => (
                <button
                  key={a.value}
                  type="button"
                  aria-label={`Donate ${a.value} · ${a.detail}`}
                  className="group flex flex-col items-center rounded-2xl border border-cream-200 bg-cream-50 px-3 py-4 transition-colors hover:border-rust-400 hover:bg-white focus-visible:outline-2 focus-visible:outline-rust-500"
                >
                  <span className="font-display text-2xl font-medium text-ink-900 transition-colors group-hover:text-rust-600">
                    {a.value}
                  </span>
                  <span className="mt-1 text-[11px] leading-4 text-ink-400">
                    {a.detail}
                  </span>
                </button>
              ))}
            </div>
            <button
              type="button"
              className="mt-3 w-full rounded-2xl border border-dashed border-cream-300 bg-transparent px-4 py-3 text-sm font-semibold text-ink-500 transition-colors hover:border-rust-400 hover:text-rust-600"
            >
              Other amount
            </button>
            <Button
              variant="accent"
              size="lg"
              externalHref={`mailto:${site.email}?subject=Donation`}
              className="mt-6 w-full"
            >
              Give
            </Button>
            <p className="mt-4 text-center text-xs leading-5 text-ink-400">
              {/* TODO: swap this note once a real payment processor is wired up */}
              Online payment arrives with our next update.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
