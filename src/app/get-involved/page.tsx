import type { Metadata } from "next";
import { ComingSoon } from "@/components/ComingSoon";

export const metadata: Metadata = {
  title: "Get Involved",
  description:
    "Volunteer with Sikh Youth of America. Sign up to serve in events, seva, outreach, and more.",
};

// Placeholder route — the full Get Involved page (with the volunteer form) is
// built in a later step.
export default function GetInvolvedPlaceholder() {
  return (
    <ComingSoon
      title="Get Involved"
      message="The volunteer sign-up form lands here next. Until it's live, reach us directly by email or through our socials in the footer."
      actionLabel="Contact us"
      actionHref="/contact"
    />
  );
}
