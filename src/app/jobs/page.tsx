import type { Metadata } from "next";
import { SampleTag } from "@/components/SampleTag";
import { jobs } from "@/data/jobs";
import { ApplicationForm } from "./ApplicationForm";

export const metadata: Metadata = {
  title: "Job opportunities",
  description: "Open roles at Sikh Youth of America, and how to apply.",
};

export default function JobsPage() {
  return (
    <section className="lg:grid lg:grid-cols-2">
      {/* Roles on the left, the form always beside them */}
      <div className="px-gutter pt-[clamp(32px,4.4vw,76px)] pb-band min-[1640px]:pl-[calc((100vw-1640px)/2+72px)]">
        <h1>Job opportunities</h1>
        <h2 className="mt-[clamp(40px,5vw,84px)] mb-6">Open roles</h2>
        {jobs.length > 0 ? (
          <ul className="border-b border-ink">
            {jobs.map((j) => (
              <li key={j.title} className="border-t border-ink py-7">
                <h3>
                  {j.title}
                  <SampleTag show={j.sample} />
                </h3>
                <p className="mt-1 text-copper">
                  {j.location}, {j.type.toLowerCase()}
                </p>
                <p className="mt-3 max-w-[34em]">{j.description}</p>
              </li>
            ))}
          </ul>
        ) : (
          <p className="lead border-y border-ink py-7 text-ink">
            No open roles right now. Send a general application with the form.
          </p>
        )}
      </div>
      <div
        id="apply"
        className="bg-mist px-gutter py-[clamp(48px,4.4vw,76px)] min-[1640px]:pr-[calc((100vw-1640px)/2+72px)]"
      >
        <h2>Apply</h2>
        <p className="lead mt-4 mb-10">One form for every role. Attach your resume as a PDF or Word file.</p>
        <ApplicationForm positions={jobs.filter((j) => !j.sample).map((j) => j.title)} />
      </div>
    </section>
  );
}
