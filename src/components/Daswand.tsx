import Link from "next/link";
import { TenthPart } from "./TenthPart";

/** ਦਸਵੰਧ and its tenth part. The same section on Home and at the top of the Daswand page. */
export function Daswand({ as: Heading = "h2", href }: { as?: "h1" | "h2"; href: string }) {
  return (
    <section className="wrap cols items-end gap-y-12 py-band">
      <div className="md:col-span-6">
        <Heading>
          <span lang="pa" className="pa-1 block">
            ਦਸਵੰਧ
          </span>
          <span className="h3 mt-2 block">Give your daswand</span>
        </Heading>
        <p className="lead mt-6 max-w-[34em]">
          Daswand is the tenth part a Sikh sets aside for the community. Yours supports the magazine, the archive, the
          exhibitions and the youth who run them.
        </p>
        <Link href={href} className="btn btn-marigold mt-8">
          Give daswand
        </Link>
      </div>
      <TenthPart className="h-[clamp(200px,30vw,480px)] md:col-span-5 md:col-start-8" />
    </section>
  );
}
