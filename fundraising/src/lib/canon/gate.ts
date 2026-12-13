import type { Charity } from "@/lib/types";

export function verifyBlockers(charity: Charity): string[] {
  const blockers: string[] = [];
  if (!charity.name.trim()) blockers.push("Add the charity name.");
  if (!charity.capacity.whoWeHelp.trim()) {
    blockers.push("Write who the charity helps, in words you would send to a donor.");
  }
  if (!charity.capacity.senderName.trim() || !charity.capacity.senderRole.trim()) {
    blockers.push("Add the sender's name and role.");
  }
  const sender = charity.team.find(
    (person) => person.name.trim().toLowerCase() === charity.capacity.senderName.trim().toLowerCase(),
  );
  if (sender && /\b(clinical|therapist|counsellor|counselor)\b/i.test(charity.capacity.senderRole) && !sender.clinical) {
    blockers.push("The sender is tagged non-clinical. Do not describe them as clinical.");
  }
  if (!charity.services.some((service) => service.kind === "ongoing")) {
    blockers.push("Keep at least one ongoing service. One-off pilots stay in the other list.");
  }
  if (charity.services.some((service) => service.kind === "unsorted")) {
    blockers.push("Sort every extracted line into ongoing or one-off before you verify.");
  }
  const hasFigures = charity.annualExpenditure != null && charity.directUsersCount != null;
  if (!hasFigures && !charity.capacity.figuresConfirmed) {
    blockers.push("Enter the audited expenditure and direct users, or confirm that the report does not state them.");
  }
  if (!charity.capacity.exclusionsConfirmed) {
    blockers.push("Confirm the excluded industries, even if the list is empty.");
  }
  if (!charity.proof.some((item) => item.story.trim() && item.quote.trim())) {
    blockers.push("Add at least one real story and a verified quote. Proposals cannot invent them.");
  }
  return blockers;
}

export function isVerified(charity: Charity): boolean {
  return Boolean(charity.truthVerifiedAt);
}
