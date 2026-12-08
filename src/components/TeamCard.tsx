import type { TeamMember } from "@/data/team";
import { Card } from "@/components/ui/Card";

export function TeamCard({ member }: { member: TeamMember }) {
  return (
    <Card className="flex flex-col items-center text-center">
      {/* Placeholder avatar — swap for a real photo in this component once provided. */}
      <div
        aria-hidden
        className="flex h-16 w-16 items-center justify-center rounded-full bg-navy-700 text-lg font-semibold text-white"
      >
        {member.initials}
      </div>
      <h3 className="mt-4 text-base font-semibold text-slate-900">
        {member.name}
      </h3>
      <p className="mt-0.5 text-sm font-medium text-saffron-600">
        {member.role}
      </p>
      <p className="mt-3 text-sm leading-6 text-slate-600">{member.bio}</p>
    </Card>
  );
}
