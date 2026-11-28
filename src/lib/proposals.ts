import { ProposalData } from "@/types";

const STORAGE_PREFIX = "cpg_proposals_";

export function getProposals(userId: string): ProposalData[] {
  try {
    const raw = localStorage.getItem(STORAGE_PREFIX + userId);
    if (!raw) return [];
    return JSON.parse(raw) as ProposalData[];
  } catch {
    return [];
  }
}

export function saveProposal(userId: string, proposal: ProposalData): void {
  const list = getProposals(userId);
  const idx = list.findIndex((p) => p.id === proposal.id);
  if (idx >= 0) {
    list[idx] = proposal;
  } else {
    list.unshift(proposal);
  }
  localStorage.setItem(STORAGE_PREFIX + userId, JSON.stringify(list));
}

export function deleteProposal(userId: string, id: string): void {
  const list = getProposals(userId).filter((p) => p.id !== id);
  localStorage.setItem(STORAGE_PREFIX + userId, JSON.stringify(list));
}

export function getProposal(userId: string, id: string): ProposalData | null {
  return getProposals(userId).find((p) => p.id === id) || null;
}
